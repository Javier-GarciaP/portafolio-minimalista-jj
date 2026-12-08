import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { PROFILE } from "../src/data/profile.ts";
import { PROJECTS, getNextProject, getProjectBySlug } from "../src/data/projects.ts";
import {
  buildMailtoUrl,
  buildQuizSummary,
  buildWhatsappUrl,
} from "../src/lib/contactQuiz.ts";

describe("Datos del portafolio y CV", () => {
  it("contiene exactamente los 11 proyectos aprobados con slugs únicos", () => {
    assert.equal(PROJECTS.length, 11);
    const slugs = new Set(PROJECTS.map((p) => p.slug));
    assert.equal(slugs.size, 11);
  });

  it("marca solo Control de Estudios CEN, Scanly y Sprixel como destacados en CV", () => {
    const cvSlugs = PROJECTS.filter((p) => p.featuredInCv).map((p) => p.slug);
    assert.deepEqual(cvSlugs, ["control-de-estudios-cen", "scanly", "sprixel"]);
  });

  it("no expone repositorios privados en proyectos de clientes", () => {
    const clientProjects = PROJECTS.filter((p) => p.category === "client");
    assert.equal(clientProjects.length, 4);
    for (const p of clientProjects) {
      assert.equal(p.repoUrl, undefined, `Cliente ${p.name} no debe tener repoUrl`);
    }
  });

  it("todas las capturas referenciadas existen en public/", () => {
    for (const p of PROJECTS) {
      for (const cap of p.captures) {
        const abs = resolve(process.cwd(), "public", cap.src.replace(/^\//, ""));
        assert.ok(existsSync(abs), `Falta la captura ${cap.src}`);
      }
    }
  });

  it("mantiene las 12 tecnologías reales y el handle @donsistema.dev", () => {
    assert.equal(PROFILE.handle, "@donsistema.dev");
    assert.equal(PROFILE.technologies.length, 12);
    const names = PROFILE.technologies.map((t) => t.name);
    assert.ok(!names.includes(".NET 10"));
    assert.ok(!names.includes("Kotlin"));
    assert.ok(names.includes("Tauri (Rust)"));
    assert.ok(names.includes("SQLite / D1"));
  });

  it("navegación circular entre proyectos funciona correctamente", () => {
    const first = getProjectBySlug("bodegon-goyo");
    assert.ok(first);
    const last = PROJECTS[PROJECTS.length - 1];
    assert.equal(getNextProject(last.slug).slug, PROJECTS[0].slug);
  });

  it("incluye los archivos públicos base de SEO (og-image y robots.txt)", () => {
    assert.ok(existsSync(resolve(process.cwd(), "public", "og-image.png")));
    assert.ok(existsSync(resolve(process.cwd(), "public", "robots.txt")));
  });
});

describe("Lógica del quiz de contacto", () => {
  const sample = {
    need: "business-system",
    stage: "digitize",
    timeline: "this-month",
    name: "Carlos",
    note: "Control de inventario",
  };

  it("formatea el resumen en español con nombre y nota", () => {
    const text = buildQuizSummary(sample, "es");
    assert.match(text, /Hola José Javier, soy Carlos/);
    assert.match(text, /Necesidad:/);
    assert.match(text, /Control de inventario/);
  });

  it("formatea el resumen en inglés correctamente", () => {
    const text = buildQuizSummary(sample, "en");
    assert.match(text, /Hi José Javier, I'm Carlos/);
    assert.match(text, /Need:/);
  });

  it("genera URLs válidas de WhatsApp y correo codificadas", () => {
    const wa = buildWhatsappUrl(sample, "es");
    assert.ok(wa.startsWith("https://wa.me/584247389312?text="));
    assert.ok(decodeURIComponent(wa).includes("Control de inventario"));

    const mail = buildMailtoUrl(sample, "es");
    assert.ok(mail.startsWith("mailto:josejaviergarciap123@gmail.com?subject="));
    assert.ok(decodeURIComponent(mail).includes("Carlos"));
  });
});
