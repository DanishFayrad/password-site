const knex = require('knex');
const path = require('path');


const db = knex({
  client: 'sqlite3',
  connection: {
    
    filename: path.join(__dirname, 'database.sqlite')
  },
  useNullAsDefault: true
});


const initDb = async () => {
  try {
    
    await db.raw('SELECT 1');
    console.log("SUCCESS: Database connection established.");

    
    const hasUsersTable = await db.schema.hasTable('users');
    if (!hasUsersTable) {
      await db.schema.createTable('users', (table) => {
        table.increments('id').primary();
        table.string('master_password').notNullable();
        table.timestamp('created_at').defaultTo(db.fn.now());
      });
      console.log("INFO: Users table initialized for Personal Vault.");
    }

    
    const hasItemsTable = await db.schema.hasTable('items');
    if (!hasItemsTable) {
      await db.schema.createTable('items', (table) => {
        table.increments('id').primary();
        table.string('type').notNullable();      
        table.string('title').notNullable();
        table.text('data').notNullable();         
        table.integer('is_favorite').defaultTo(0); 
        table.timestamp('created_at').defaultTo(db.fn.now());
      });
      console.log("INFO: Items table created.");
    }
    
    const hasColumn = await db.schema.hasColumn('items', 'is_favorite');
    if (!hasColumn) {
      await db.schema.table('items', (table) => {
        table.integer('is_favorite').defaultTo(0);
      });
      console.log("INFO: is_favorite column added to items table.");
    }
    
    const hasSettingsTable = await db.schema.hasTable('settings');
    if (!hasSettingsTable) {
      await db.schema.createTable('settings', (table) => {
        table.increments('id').primary();
        table.integer('fingerprint').defaultTo(0);
        table.integer('faceId').defaultTo(0);
        table.timestamp('updated_at').defaultTo(db.fn.now());
      });
      await db('settings').insert({ fingerprint: 0, faceId: 0 });
      console.log("INFO: Settings table created.");
    }
    
    const hasFingerprintsTable = await db.schema.hasTable('fingerprints');
    if (!hasFingerprintsTable) {
      await db.schema.createTable('fingerprints', (table) => {
        table.increments('id').primary();
        table.string('name').notNullable().defaultTo('Fingerprint 1');
        table.timestamp('created_at').defaultTo(db.fn.now());
      });
      console.log("INFO: Fingerprints table created.");
    }
    
    const hasFaceIdTable = await db.schema.hasTable('face_id');
    if (!hasFaceIdTable) {
      await db.schema.createTable('face_id', (table) => {
        table.increments('id').primary();
        table.string('unlock_preference').notNullable()
          .defaultTo('stay_on_lock_screen');
        
        table.timestamp('created_at').defaultTo(db.fn.now());
      });
      console.log("INFO: Face ID table created.");
    }
  } catch (error) {
    console.error("ERROR: Database connection failed!", error);
  }
};

module.exports = { db, initDb };