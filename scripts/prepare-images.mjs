// Copies images/ into public/images. Runs before dev and build.
import { cpSync, rmSync } from "node:fs";

rmSync("public/images", { recursive: true, force: true });
cpSync("images", "public/images", { recursive: true, filter: (src) => !src.endsWith(".DS_Store") });
