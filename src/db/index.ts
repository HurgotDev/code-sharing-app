import path from "path";

import sqlite3 from "sqlite3";

const dbPath = path.join(process.cwd(), "database.sqlite");

let db: sqlite3.Database;

export function connectDB(): Promise<sqlite3.Database> {
  if (db) {
    return db;
  }

  return new Promise((resolve, reject) => {
    db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        reject(err);

        return;
      }

      // Create table if it doesn't exist
      db!.run(
        `
				CREATE TABLE IF NOT EXISTS shared (
					id INTEGER PRIMARY KEY AUTOINCREMENT,
					sharedId TEXT UNIQUE NOT NULL,
					code TEXT NOT NULL,
					language TEXT NOT NULL,
					theme TEXT NOT NULL,
					ip TEXT,
					userAgent TEXT NOT NULL,
					createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
				)
			`,
        (err) => {
          if (err) {
            reject(err);

            return;
          }
          resolve(db);
        },
      );
    });
  });
}

export async function disconnectDB(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (db) {
      db.close((err) => {
        if (err) {
          reject(err);

          return;
        }
        db = null;
        resolve();
      });
    } else {
      resolve();
    }
  });
}

export function getDB(): sqlite3.Database | null {
  return db;
}
