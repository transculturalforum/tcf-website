// The photos stay in the old site's images/ folder; copy them in for dev and build.
import { cpSync } from "node:fs";
cpSync("../images", "public/images", { recursive: true });
