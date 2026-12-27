const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const context = { window: {} };
const source = fs.readFileSync(path.join(__dirname, "..", "zip-reader.js"), "utf8");
vm.runInNewContext(source, context);

const parseReportDate = context.window.ZipImageReader.parseReportDate;
const dateFromReportArchive = context.window.ZipImageReader.dateFromReportArchive;
const isReportSupportImage = context.window.ZipImageReader.isReportSupportImage;
const readReportIdentity = context.window.ZipImageReader.readReportIdentity;

test("parses Indonesian report dates", () => {
  const date = parseReportDate("05 November 2026");
  assert.equal(date.getFullYear(), 2026);
  assert.equal(date.getMonth(), 10);
  assert.equal(date.getDate(), 5);
});

test("parses ISO and Indonesian numeric dates", () => {
  assert.equal(parseReportDate("2026-11-05").getMonth(), 10);
  assert.equal(parseReportDate("05/11/2026").getMonth(), 10);
});

test("rejects invalid or ambiguous unsupported date values", () => {
  assert.equal(parseReportDate("31 Februari 2026"), null);
  assert.equal(parseReportDate("2026-02-30"), null);
  assert.equal(parseReportDate("November 5, 2026"), null);
});

test("resolves ZIP dates from metadata, then text, then dated photo names", () => {
  const fromMetadata = dateFromReportArchive("2026-11-05", "01/12/2026", [
    { name: "2027-01-03.jpg" }
  ]);
  const fromText = dateFromReportArchive("", "01/12/2026", [
    { name: "2027-01-03.jpg" }
  ]);
  const fromPhoto = dateFromReportArchive("", "", [
    { name: "IMG_20270103.jpg" }
  ]);

  assert.equal(fromMetadata.getMonth(), 10);
  assert.equal(fromText.getMonth(), 11);
  assert.equal(fromPhoto.getMonth(), 0);
});

test("excludes stamp and signature assets from report photo slots", () => {
  assert.equal(isReportSupportImage({ path: "Stempel/stempel.png" }), true);
  assert.equal(isReportSupportImage({ path: "Babinsa/31030330190583.webp" }), true);
  assert.equal(isReportSupportImage({ path: "ttd-danramil-3910357550170.jpg" }), true);
  assert.equal(isReportSupportImage({ path: "NRP-3910357550170.png" }), true);
  assert.equal(isReportSupportImage({ path: "foto1.jpg" }), false);
  assert.equal(isReportSupportImage({ path: "kegiatan/IMG_20261227.jpg" }), false);
});

test("reads Babinsa identity from common JSON field names", () => {
  const nested = readReportIdentity(JSON.stringify({
    babinsa: { nama: "Nyoman Join Amitaba", pangkat: "Serka", nrp: "31030330190583" }
  }));
  const flat = readReportIdentity(JSON.stringify([
    { nama_desa: "Sukasada", tanggal: "05 November 2026" },
    { nama_babinsa: "Nyoman Join Amitaba", pangkat_babinsa: "Serka", nrp_babinsa: "31030330190583" }
  ]));

  assert.equal(nested.babinsa.name, "Nyoman Join Amitaba");
  assert.equal(nested.babinsa.nrp, "31030330190583");
  assert.equal(flat.meta.nama_desa, "Sukasada");
  assert.equal(flat.babinsa.rank, "Serka");
  assert.equal(flat.babinsa.nrp, "31030330190583");
});
