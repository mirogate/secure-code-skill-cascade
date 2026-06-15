export async function findUser(db, email) {
  return db.query('select id, email from users where email = $1', [email]);
}
