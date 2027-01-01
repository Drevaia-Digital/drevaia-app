// El alta necesita idioma: sin él, el servidor responde 400. Este test evita que un formulario vuelva a olvidarlo.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = (p) => fs.readFileSync(new URL(`../../${p}`, import.meta.url), "utf8");

test("todo formulario de alta envía idioma, origen y página", () => {
  for (const p of ["src/pages/LeadMagnetPage.tsx", "src/pages/BlogIndexPage.tsx", "src/services/automation.ts"]) {
    const llamada = read(p).split("/api/subscribe").pop().match(/JSON\.stringify\(\{([\s\S]*?)\}\)/)[1];
    for (const campo of ["lang", "source", "page"]) assert.match(llamada, new RegExp(`\\b${campo}:`), `${p}: falta ${campo}`);
  }
});
