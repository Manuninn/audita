// Corre todas las pruebas en orden y falla si alguna falla.
const { execFileSync } = require("child_process");
const tests = ["p0-cuentas-moderacion", "nuevos", "p1-social", "p2-coleccion", "auditoria","paravos","carga-ux","artista-link"];
let bad = 0;
for (const t of tests) {
  console.log(`\n=== ${t}`);
  try { execFileSync(process.execPath, [`${__dirname}/${t}.js`], { stdio: "inherit", timeout: 240000 }); }
  catch (e) { bad++; console.log(`✗ ${t} falló`); }
}
if (bad) { console.log(`\n${bad} prueba(s) fallaron`); process.exit(1); }
console.log("\nTodas las pruebas pasaron");
