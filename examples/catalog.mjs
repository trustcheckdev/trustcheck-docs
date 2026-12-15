import { readFile } from "node:fs/promises";

const spec = JSON.parse(await readFile(new URL("../openapi.json", import.meta.url), "utf8"));
const example = spec.paths["/breaches"].get.responses[200].content["application/json"].example;

async function loadCatalog() {
  if (process.argv.includes("--sample")) return example;
  const url = new URL("https://trustchecked.org/api/breaches");
  url.search = new URLSearchParams({ q: "Email addresses", limit: "10" });
  const response = await fetch(url, {
    signal: AbortSignal.timeout(10000),
    headers: { Accept: "application/json", "User-Agent": "TrustCheck-Docs/1.0" },
  });
  if (!response.ok) throw new Error("TrustCheck HTTP " + response.status);
  return response.json();
}

const result = await loadCatalog();
if (!result.ok || !Array.isArray(result.items)) throw new Error("Unexpected catalog response");
console.table(result.items.map(({ name, addedDate, date, pwnCount }) => ({
  name, addedDate, incidentDate: date, records: pwnCount,
})));
