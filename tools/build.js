// Arma app.js juntando los módulos en orden (sin dependencias). Correr: node tools/build.js
// Los módulos son scripts clásicos que comparten el ámbito global, así que juntarlos no cambia cómo se comportan.
const fs=require("fs"),path=require("path");const root=path.join(__dirname,"..");
const files=["recos.js","recos2.js","venues.js",...fs.readdirSync(path.join(root,"js")).filter(f=>/^\d\d-.*\.js$/.test(f)&&f!="00-boot.js").sort().map(f=>"js/"+f)];
const out=["// Generado por tools/build.js: no editar a mano. Editá los archivos de js/ y volvé a correr el build.\n"];
for(const f of files){out.push(`\n// ==== ${f} ====\n`,fs.readFileSync(path.join(root,f),"utf8").trimEnd(),"\n;")}
const txt=out.join("");fs.writeFileSync(path.join(root,"app.js"),txt);
console.log(`app.js: ${files.length} archivos, ${(txt.length/1024).toFixed(0)} KB`);
// La versión del service worker sale del contenido: si cambia algo de la app, los teléfonos reciben la versión nueva.
const crypto=require("crypto");const h=crypto.createHash("sha256");
for(const f of ["index.html","app.js","js/00-boot.js","fonts/fonts.css","manifest.webmanifest",...fs.readdirSync(path.join(root,"efem")).sort().map(x=>"efem/"+x)])h.update(fs.readFileSync(path.join(root,f)));
const ver="audita-"+h.digest("hex").slice(0,10);const swp=path.join(root,"sw.js");const sw=fs.readFileSync(swp,"utf8");
const sw2=sw.replace(/const C="[^"]*"/,`const C="${ver}"`);if(sw2!=sw)fs.writeFileSync(swp,sw2);console.log("sw:",ver);
