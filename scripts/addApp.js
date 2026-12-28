// Adds the React app (sign-up, login, demo, product and legal pages) to the Astro build.
import fs from "node:fs";
import routes from "../app/src/routes.json" with { type: "json" };

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const html = fs.readFileSync("dist-app/index.html", "utf8");

for (const dir of ["_vite", "Assets"]) {
  fs.cpSync(`dist-app/${dir}`, `dist/${dir}`, { recursive: true });
}

for (const [route, { title, description }] of Object.entries(routes)) {
  const file = `dist${route}.html`;
  if (fs.existsSync(file) || fs.existsSync(`dist${route}/index.html`)) {
    throw new Error(`${route} exists in both the Astro site and the app`);
  }
  const url = `https://flokwise.in${route}`;
  fs.writeFileSync(
    file,
    html
      .replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`)
      .replace(/(name="description" content=")[^"]*/, `$1${esc(description)}`)
      .replace(/(property="og:title" content=")[^"]*/, `$1${esc(title)}`)
      .replace(/(property="og:description" content=")[^"]*/, `$1${esc(description)}`)
      .replace(/(property="og:url" content=")[^"]*/, `$1${url}`)
      .replace(/(rel="canonical" href=")[^"]*/, `$1${url}`),
  );
}
console.log(`Added ${Object.keys(routes).length} app pages to dist`);
