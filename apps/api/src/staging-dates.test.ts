// SOLO PARA LA RAMA `staging`, igual que packages/shared/src/stagingDates.ts: las fechas de Año Nuevo, tres días antes.
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { festiveShift } from "@mortero/shared/stagingDates";

process.env.DATA_DIR = mkdtempSync(path.join(tmpdir(), "qule-staging-dates-"));
process.env.APP_URL = "https://staging-prueba.example";
process.env.NOCHEBUENA_GROUP_ID = "fiestas";

test("las fechas se adelantan solo en la dirección de staging", () => {
  for (const host of ["qule.ar", "www.qule.ar", "localhost", "127.0.0.1", ""]) assert.equal(festiveShift(host), 0, host);
  assert.equal(festiveShift("staging-prueba.example"), 3 * 24 * 3_600_000);
});

test("en staging el grupo abre el 28 a las 12 y se vacía el 30 a las 2", async () => {
  const { closingOf, isOpenEntryDay, isResting, restingMessage } = await import("./openEntry.js");
  const resting = (iso: string) => isResting("fiestas", new Date(iso));
  assert.equal(resting("2026-12-28T11:59:00-03:00"), true);
  assert.equal(restingMessage(new Date("2026-12-28T11:59:00-03:00")), "Nadie brinda solo descansa hasta el 28 de diciembre a las 12.");
  assert.equal(resting("2026-12-28T12:00:00-03:00"), false);
  assert.equal(isOpenEntryDay(new Date("2026-12-29T23:59:00-03:00")), true);
  assert.equal(isOpenEntryDay(new Date("2026-12-30T00:00:00-03:00")), false);
  assert.deepEqual(closingOf("fiestas", new Date("2026-12-30T01:00:00-03:00")), { at: "2026-12-30T05:00:00.000Z", back: null });
  assert.equal(resting("2026-12-30T02:00:00-03:00"), true);
});
