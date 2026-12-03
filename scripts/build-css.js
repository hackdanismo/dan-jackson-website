const { execFileSync } = require("node:child_process");
const { readFileSync, writeFileSync } = require("node:fs");

const htmlPath = "index.html";
const html = readFileSync(htmlPath, "utf8");
const criticalStyle = /<style id="critical-css">[\s\S]*?<\/style>/;
if (!criticalStyle.test(html)) {
    throw new Error("Missing critical-css style element in index.html");
}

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

// Inline URLs resolve relative to index.html, rather than dist/styles/.
const criticalCss = readFileSync("dist/styles/main.css", "utf8")
    .replaceAll("../../fonts/", "./fonts/").trim();
writeFileSync(htmlPath, html.replace(criticalStyle,
    () => `<style id="critical-css">${criticalCss}</style>`));
