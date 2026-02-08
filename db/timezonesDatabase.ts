import {open} from '@op-engineering/op-sqlite'

export const db = open({
    name: 'timezones.db',
    location: 'default',
});

export async function initializeDatabase() {
  try {
    await db.execute(`
      CREATE TABLE IF NOT EXISTS timezones (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        zoneName TEXT NOT NULL,
        countryCode TEXT,
        countryName TEXT,
        gmtOffset INTEGER,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE INDEX IF NOT EXISTS countryName_idx ON timezones (countryName);
    `);
  } catch (error) {
    console.error('Failed to create timezones table:', error);
    throw error;
  }
}