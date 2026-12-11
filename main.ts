// make.fun entry: a hosts-file mix-up during a client demo.
const LINE = "my hosts file still points prod at 127.0.0.1, so my laptop thought it WAS production, and it broke at 9:04 a.m. while the client watched.";

function validate(line: string): number {
  if (line.trim().length === 0) {
    throw new Error("Entry must contain non-whitespace characters.");
  }
  if (line !== line.trim()) {
    throw new Error("Entry must have no leading or trailing whitespace.");
  }
  if (/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/u.test(line)) {
    throw new Error("Entry must have no newlines or control characters.");
  }
  const count = Array.from(line).length;
  if (count > 200) {
    throw new Error("Entry must contain at most 200 code points.");
  }
  return count;
}

async function main(): Promise<void> {
  const count = validate(LINE);
  const { mkdir, writeFile } = await import("node:fs/promises");
  const { join } = await import("node:path");
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await mkdir(outputDir, { recursive: true });
  await writeFile(join(outputDir, "entry.txt"), LINE, "utf8");
  console.log(`Entry written successfully (${count} characters, counted as code points).`);
  console.log(LINE);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
