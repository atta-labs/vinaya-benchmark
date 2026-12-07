import { describe, expect, test } from "bun:test";
import { EXIT_BAD_QUERY, run } from "../src/cli.ts";

describe("csvq command line", () => {
	test("a missing query is exit code 2 with one error line", () => {
		const outcome = run([]);
		expect(outcome.exitCode).toBe(EXIT_BAD_QUERY);
		expect(outcome.stdout).toBe("");
		expect(outcome.stderr).toBe("csvq: missing query\n");
	});
});
