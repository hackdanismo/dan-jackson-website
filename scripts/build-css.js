const { execFileSync } = require("node:child_process");
const { readFileSync, writeFileSync } = require("node:fs");

for (const name of ["main", "deferred"]) {
    const output = `dist/styles/${name}.css`;
    execFileSync("bun", [
        "build", `./styles/${name}.css`, "--outfile", output,
        "--minify", "--external", "*.woff2",
    ], { stdio: "inherit" });

    // External URLs are preserved by Bun. Rebase them from styles/ to dist/styles/.
    // Keeping fonts external also lets the HTML font preload share the same cache entry.
    const css = readFileSync(output, "utf8");
    writeFileSync(output, css.replaceAll("../fonts/", "../../fonts/"));
}
