/**
 * DREVAIA OS contract runner.
 *
 * Runs each executable *.contract.ts file in an isolated Deno process so a
 * failure is reported against its source file and cannot stop later checks.
 */

function joinPath(base: string, child: string): string {
  const separator = Deno.build.os === "windows" ? "\\" : "/";
  return `${base.replace(/[\\/]+$/, "")}${separator}${child}`;
}

async function findContracts(directory: string): Promise<string[]> {
  const found: string[] = [];

  for await (const entry of Deno.readDir(directory)) {
    const path = joinPath(directory, entry.name);

    if (entry.isDirectory) {
      found.push(...await findContracts(path));
    } else if (entry.isFile && entry.name.endsWith(".contract.ts")) {
      found.push(path);
    }
  }

  return found;
}

const osRoot = await Deno.realPath(new URL("../", import.meta.url));
const roots = ["control-plane", "identity"];
const contracts: string[] = [];

for (const root of roots) {
  contracts.push(...await findContracts(joinPath(osRoot, root)));
}

contracts.sort((left, right) => left.localeCompare(right));

if (contracts.length === 0) {
  console.error("FAIL: no *.contract.ts files found in control-plane or identity.");
  Deno.exit(1);
}

console.log(`DREVAIA OS contract verification: ${contracts.length} files`);

let passed = 0;
let failed = 0;

for (const contractPath of contracts) {
  const relativePath = contractPath
    .slice(osRoot.length + 1)
    .replaceAll("\\", "/");

  let result: Deno.CommandOutput;

  try {
    result = await new Deno.Command(Deno.execPath(), {
      args: [
        "run",
        "--no-config",
        "--no-lock",
        "--no-prompt",
        "--no-remote",
        "--no-npm",
        contractPath,
      ],
      stdout: "piped",
      stderr: "piped",
    }).output();
  } catch (error) {
    failed++;
    console.error(`[FAIL] ${relativePath}`);
    console.error(error instanceof Error ? error.stack ?? error.message : String(error));
    continue;
  }

  const stdout = new TextDecoder().decode(result.stdout);
  const stderr = new TextDecoder().decode(result.stderr);
  const emittedPass = /\bPASS\b/i.test(`${stdout}\n${stderr}`);

  if (result.code === 0 && emittedPass) {
    passed++;
    console.log(`[PASS] ${relativePath}`);
    continue;
  }

  failed++;
  console.error(`[FAIL] ${relativePath} (exit ${result.code}${result.signal ? `, signal ${result.signal}` : ""})`);

  const details = [stdout.trim(), stderr.trim()].filter(Boolean).join("\n");
  if (details) {
    console.error(details);
  } else if (result.code === 0) {
    console.error("Contract exited successfully but did not emit a PASS marker.");
  }
}

console.log(`\nResults: total=${contracts.length} PASS=${passed} FAIL=${failed}`);

if (failed > 0) {
  Deno.exit(1);
}
