#!/usr/bin/env node
// Validates data/idioms.json against data/idioms.schema.json without extra
// dependencies, plus the rules a schema can't express: unique ids, unique
// English idioms, and Persian text written with Persian ی/ک, not Arabic ي/ك.
import { readFileSync } from "node:fs";

const read = (p) => JSON.parse(readFileSync(new URL(`../${p}`, import.meta.url), "utf8"));
const schema = read("data/idioms.schema.json");
let data;
try {
  data = read("data/idioms.json");
} catch (e) {
  console.error(`❌ data/idioms.json is not valid JSON: ${e.message}`);
  process.exit(1);
}

const item = schema.items;
const errors = [];
const err = (i, msg) => errors.push(`#${i} ${data[i]?.id ?? ""}: ${msg}`);

if (!Array.isArray(data)) {
  console.error("❌ data/idioms.json must be an array");
  process.exit(1);
}

const seenIds = new Set();
const seenEnglish = new Set();
const persianFields = ["persianEquivalents", "literal", "meaning", "exampleTranslation"];

data.forEach((entry, i) => {
  if (typeof entry !== "object" || entry === null) return err(i, "not an object");
  for (const key of item.required) if (!(key in entry)) err(i, `missing "${key}"`);
  for (const key of Object.keys(entry)) if (!(key in item.properties)) err(i, `unknown field "${key}"`);

  for (const [key, rule] of Object.entries(item.properties)) {
    const v = entry[key];
    if (v === undefined) continue;
    if (rule.type === "string") {
      if (typeof v !== "string" || !v.trim()) { err(i, `"${key}" must be a non-empty string`); continue; }
      if (rule.minLength && v.trim().length < rule.minLength) err(i, `"${key}" is too short`);
      if (rule.pattern && !new RegExp(rule.pattern).test(v)) err(i, `"${key}" does not match ${rule.pattern}`);
    }
    if (rule.type === "boolean" && typeof v !== "boolean") err(i, `"${key}" must be true or false`);
    if (rule.enum && !rule.enum.includes(v)) err(i, `"${key}" must be one of ${rule.enum.join(", ")}`);
    if (rule.type === "array") {
      if (!Array.isArray(v)) { err(i, `"${key}" must be an array`); continue; }
      if (rule.minItems && v.length < rule.minItems) err(i, `"${key}" needs at least ${rule.minItems}`);
      if (rule.maxItems && v.length > rule.maxItems) err(i, `"${key}" allows at most ${rule.maxItems}`);
      v.forEach((x) => {
        if (typeof x !== "string" || !x.trim()) err(i, `"${key}" items must be non-empty strings`);
        if (rule.items.enum && !rule.items.enum.includes(x)) err(i, `"${key}" has unknown value "${x}"`);
      });
    }
  }

  if (seenIds.has(entry.id)) err(i, `duplicate id`);
  seenIds.add(entry.id);
  const en = String(entry.english ?? "").toLowerCase();
  if (seenEnglish.has(en)) err(i, `duplicate idiom "${entry.english}"`);
  seenEnglish.add(en);

  for (const f of persianFields) {
    const text = [entry[f]].flat().join(" ");
    if (/[يك]/.test(text)) err(i, `"${f}" uses Arabic ي/ك; use Persian ی/ک`);
  }
});

if (errors.length) {
  console.error(`❌ ${errors.length} problem(s) in data/idioms.json:\n` + errors.map((e) => "  - " + e).join("\n"));
  process.exit(1);
}
const withEq = data.filter((d) => d.persianEquivalents.length).length;
console.log(`✅ ${data.length} idioms valid (${withEq} with a Persian equivalent, ${data.filter((d) => d.reviewed).length} reviewed)`);
