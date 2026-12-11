import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sear 6 wedges (3cm, 1 small cabbage) uncrowded in 30g butter 3 min/side; lay flat on 30g grated parmesan, roast 200°C 10 min: crisp lace crust, silky centre.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
