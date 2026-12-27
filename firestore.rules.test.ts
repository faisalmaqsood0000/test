import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
const blueprintPath = path.resolve(process.cwd(), 'firebase-blueprint.json');

test('firestore.rules enforces default-deny, verified admin email, and covers all blueprint collections', () => {
  const rules = fs.readFileSync(rulesPath, 'utf-8');
  const blueprint = JSON.parse(fs.readFileSync(blueprintPath, 'utf-8')) as {
    firestore: Record<string, unknown>;
  };

  assert.match(rules, /rules_version\s*=\s*'2'/);
  assert.match(rules, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;/);
  assert.match(rules, /request\.auth\.token\.email_verified == true/);
  assert.match(rules, /faisalmaqsood0000@gmail\.com/);

  // Ensure every collection in firebase-blueprint.json has an explicit match block
  for (const collectionPath of Object.keys(blueprint.firestore)) {
    const cleanMatch = collectionPath.replace(/^\//, '');
    assert.ok(
      rules.includes(`match /${cleanMatch}`),
      `Missing match block in firestore.rules for blueprint path ${collectionPath}`
    );
  }
});

test('firestore.rules blocks Dirty Dozen attack classes via schema, immutability, and RBAC gates', () => {
  const rules = fs.readFileSync(rulesPath, 'utf-8');

  // 1. State shortcutting: public review creation forced to pending + empty reviewedAt
  assert.match(rules, /incoming\(\)\.status == 'pending' && incoming\(\)\.reviewedAt == ''/);
  // 2. Shadow field rejection: strict hasAll + hasOnly on every entity
  assert.match(rules, /data\.keys\(\)\.hasAll\(/);
  assert.match(rules, /data\.keys\(\)\.hasOnly\(/);
  // 3. Temporal integrity: createdAt & updatedAt bound to request.time
  assert.match(rules, /incoming\(\)\.createdAt == request\.time/);
  assert.match(rules, /incoming\(\)\.updatedAt == request\.time/);
  // 4. ID poisoning guard
  assert.match(rules, /function isValidId\(id\)/);
  // 5. Denial-of-wallet string bounds
  assert.match(rules, /data\.comment\.size\(\) <= 900/);
  assert.match(rules, /data\.dataUrl\.size\(\) <= 560000/);
  // 6. Rating range guard
  assert.match(rules, /data\.rating is int && data\.rating >= 1 && data\.rating <= 5/);
  // 7. Public read & list restricted to approved reviews only
  assert.match(rules, /allow list: if existing\(\)\.status == 'approved' \|\| isAdmin\(\);/);
  // 8. Manual-only admin delete
  assert.match(rules, /allow delete: if isValidId\(reviewId\) && isAdmin\(\);/);
  // 9. Atomic reviewImages creation tied to pending parent review
  assert.match(rules, /existsAfter\(\/databases\/\$\(database\)\/documents\/reviews\/\$\(reviewId\)\)/);
  // 10. Immutable fields on review update
  assert.match(rules, /incoming\(\)\.id == existing\(\)\.id/);
  assert.match(rules, /incoming\(\)\.createdAt == existing\(\)\.createdAt/);
  assert.match(rules, /affectedKeys\(\)\.hasOnly\(/);
});
