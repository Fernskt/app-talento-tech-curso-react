// Usage: node seed-equipo.mjs   (requiere serviceAccountKey.json)
import { readFileSync } from "node:fs";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

initializeApp({ credential: cert(JSON.parse(readFileSync("./serviceAccountKey.json", "utf8"))) });
const db = getFirestore();

const equipo = [
  { id: "fernando-hasperue", nombre: "Fernando Hasperué", rol: "Desarrollador Frontend", linkedinURL: "https://www.linkedin.com/in/fernando-hasperue", fotoURL: "https://i.pravatar.cc/150?img=12" },
  { id: "juan-perez", nombre: "Juan Pérez", rol: "Diseñador UX/UI", linkedinURL: "https://www.linkedin.com/in/juan-perez", fotoURL: "https://i.pravatar.cc/150?img=33" },
  { id: "maria-gomez", nombre: "María Gomez", rol: "Desarrolladora Backend", linkedinURL: "https://www.linkedin.com/in/maria-gomez", fotoURL: "https://i.pravatar.cc/150?img=47" },
];

for (const { id, ...datos } of equipo) await db.collection("equipo").doc(id).set(datos);
console.log(`Listo: ${equipo.length} integrantes en "equipo"`);
