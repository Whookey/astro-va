import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = join(process.cwd(), "out");

function getHtmlFiles(directory) {
  return readdirSync(directory).flatMap((entry) => {
    const path = join(directory, entry);
    const stats = statSync(path);

    if (stats.isDirectory()) {
      return getHtmlFiles(path);
    }

    return entry.endsWith(".html") ? [path] : [];
  });
}

for (const file of getHtmlFiles(outDir)) {
  const normalizedPath = file.replaceAll("\\", "/");
  const shouldBeTurkish =
    normalizedPath.endsWith("/out/tr.html") || normalizedPath.includes("/out/tr/");

  if (!shouldBeTurkish) {
    continue;
  }

  const html = readFileSync(file, "utf8");
  const fixed = html.replace("<html lang=\"en\"", "<html lang=\"tr\"");

  if (fixed !== html) {
    writeFileSync(file, fixed);
  }
}
