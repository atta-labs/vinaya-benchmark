#!/usr/bin/env bun

/** Exit codes, as SPEC.md defines them. */
export const EXIT_OK = 0;
export const EXIT_CANNOT_RUN = 1;
export const EXIT_BAD_QUERY = 2;

/** What one run of `csvq` produces. */
export interface Outcome {
	readonly exitCode: number;
	readonly stdout: string;
	readonly stderr: string;
}

function failure(exitCode: number, message: string): Outcome {
	return { exitCode, stdout: "", stderr: `csvq: ${message}\n` };
}

/** Runs one query. `args` is the command line after the program name. */
export function run(args: readonly string[]): Outcome {
	const query = args[0];
	if (query === undefined || query.trim() === "")
		return failure(EXIT_BAD_QUERY, "missing query");
	return failure(EXIT_CANNOT_RUN, "not implemented");
}

if (import.meta.main) {
	const outcome = run(process.argv.slice(2));
	process.stdout.write(outcome.stdout);
	process.stderr.write(outcome.stderr);
	process.exit(outcome.exitCode);
}
