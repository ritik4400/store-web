import { describe, expect, it } from "vitest";
import { toApiError } from "./errors";

describe("toApiError", () => {
  it("uses the title of a business error", async () => {
    const error = await toApiError(Response.json({ title: "Not enough stock." }, { status: 409 }));

    expect(error).toMatchObject({ status: 409, message: "Not enough stock." });
  });

  it("copes with an empty body", async () => {
    const error = await toApiError(new Response(null, { status: 429 }));

    expect(error.message).toMatch(/too many attempts/i);
  });

  it("never shows server error details", async () => {
    const error = await toApiError(Response.json({ title: "NpgsqlException" }, { status: 500 }));

    expect(error.message).not.toContain("Npgsql");
  });
});