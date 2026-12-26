import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchTeachers } from "./teachers";

function stubOptions(options: string) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(`<select name="pendidik_id"><option value="">- Pilih -</option>${options}</select>`))
  );
}

const session = () => ({ cookies: new Map<string, string>(), csrfToken: "" });

afterEach(() => vi.unstubAllGlobals());

describe("fetchTeachers", () => {
  it("leaves out anyone labelled Lainnya, in any case, and keeps the rest", async () => {
    stubOptions(`
      <option value="1">VERAWATI - Pendidik</option>
      <option value="2">BUDI SANTOSO - Lainnya</option>
      <option value="3">SITI - LAINNYA</option>
      <option value="4">Lainnya - Pendidik</option>
      <option value="5">SRI NINGSIH - Pendidik</option>`);
    expect(await fetchTeachers(session())).toEqual([
      { id: "1", name: "VERAWATI" },
      { id: "5", name: "SRI NINGSIH" },
    ]);
  });

  it("still fails loudly when no teachers are found", async () => {
    stubOptions("");
    await expect(fetchTeachers(session())).rejects.toThrow(/zero teachers/);
  });
});
