const { db } = require('./db/db');
const bcrypt = require('bcryptjs');

async function reset() {
  try {
    const hashedPassword = await bcrypt.hash('laiba@123', 10);
    await db('users').update({ master_password: hashedPassword });
    console.log('Password successfully reset to laiba@123');
  } catch(e) {
    console.error(e);
  } finally {
    process.exit(0);
  }
}

reset();
