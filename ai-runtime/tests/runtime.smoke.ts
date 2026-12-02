/**
 * DREVAIA AI Runtime
 * Smoke Test
 */

import { runtime } from "../src";
import { Workflow } from "../src";

async function main() {
  const result = await runtime.execute({
    workflow: Workflow.CREATE_EDITORIAL_EDITION,
    input: {
      reflection: "Cuando aceptas el cambio, empiezas a crecer."
    }
  });

  console.log("\n===== DREVAIA RUNTIME TEST =====");
  console.log(JSON.stringify(result, null, 2));
}

main().catch(console.error);