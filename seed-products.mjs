// Usage: node seed-products.mjs ./products.json
// Requires: npm i firebase-admin  +  serviceAccountKey.json (Firebase Console > Project settings > Service accounts)
import { readFileSync } from "node:fs";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore, Timestamp } from "firebase-admin/firestore";

const COLLECTION = "products";
const file = process.argv[2] ?? "./products.json";

initializeApp({
  credential: cert(JSON.parse(readFileSync("./serviceAccountKey.json", "utf8"))),
});
const db = getFirestore();

// Accepts a proper JSON array or a fragment of objects without the outer [ ]
function readProducts(path) {
  const raw = readFileSync(path, "utf8").trim();
  const text = raw.startsWith("[") ? raw : `[${raw.replace(/,\s*$/, "")}]`;
  return JSON.parse(text);
}

const toTimestamp = (value) => (value ? Timestamp.fromDate(new Date(value)) : null);

function toDoc(product) {
  return {
    ...product,
    created_at: toTimestamp(product.created_at),
    updated_at: toTimestamp(product.updated_at),
  };
}

async function main() {
  const products = readProducts(file);
  console.log(`Seeding ${products.length} products into "${COLLECTION}"...`);

  // BulkWriter handles batching, rate limiting (500/50/5 ramp-up) and retries for you
  const writer = db.bulkWriter();
  let ok = 0;
  let failed = 0;

  writer.onWriteResult(() => {
    ok++;
  });
  writer.onWriteError((error) => {
    if (error.failedAttempts < 3) return true; // retry
    failed++;
    console.error(`Failed doc ${error.documentRef.path}:`, error.message);
    return false;
  });

  for (const product of products) {
    // Using the product id as the doc id makes the script idempotent:
    // re-running it overwrites/merges instead of duplicating.
    const ref = db.collection(COLLECTION).doc(String(product.id));
    writer.set(ref, toDoc(product), { merge: true });
  }

  await writer.close(); // flushes everything pending
  console.log(`Done. ok=${ok} failed=${failed}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
