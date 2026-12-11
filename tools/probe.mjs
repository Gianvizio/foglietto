// Prova: Dice, Xceed ed Eventbrite rispondono dai server di GitHub? (RA escluso)
import fs from "fs";
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const T = [
  ["dice", "https://dice.fm/browse/milano-5d68e89f7f285e094f60b00e"],
  ["xceed", "https://xceed.me/it/milano/events"],
  ["eventbrite", "https://www.eventbrite.it/d/italy--milano/events/"],
];
const out = {};
for (const [k, u] of T) {
  try {
    const r = await fetch(u, { headers: { "user-agent": UA, "accept-language": "it-IT,it;q=0.9" } });
    const t = await r.text();
    out[k] = { status: r.status, len: t.length, next: t.includes("__NEXT_DATA__"), ld: (t.match(/application\/ld\+json/g) || []).length, server: t.includes("__SERVER_DATA__") };
  } catch (e) { out[k] = { err: String(e) }; }
}
console.log(JSON.stringify(out, null, 1));
fs.writeFileSync("tools/probe-result.json", JSON.stringify(out, null, 1));
