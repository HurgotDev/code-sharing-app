import sqlite3 from "sqlite3";

import {type SharedInterface, type SharedRow} from "@/db/models/shared/shared.schema";
import {connectDB} from "@/db";

export async function createShared(shared: SharedInterface): Promise<void> {
  const db = await connectDB();

  return new Promise((resolve, reject) => {
    db.run(
      `INSERT INTO shared (sharedId, code, language, theme, ip, userAgent) 
			 VALUES (?, ?, ?, ?, ?, ?)`,
      [shared.sharedId, shared.code, shared.language, shared.theme, shared.ip, shared.userAgent],
      function (err) {
        if (err) {
          reject(err);

          return;
        }
        resolve();
      },
    );
  });
}

export async function findSharedBySharedId(sharedId: string): Promise<SharedRow | null> {
  const db = await connectDB();

  return new Promise((resolve, reject) => {
    db.get(
      `SELECT * FROM shared WHERE sharedId = ?`,
      [sharedId],
      (err, row: SharedRow | undefined) => {
        if (err) {
          reject(err);

          return;
        }
        resolve(row || null);
      },
    );
  });
}

export async function getAllShared(): Promise<SharedRow[]> {
  const db = await connectDB();

  return new Promise((resolve, reject) => {
    db.all(`SELECT * FROM shared ORDER BY createdAt DESC`, (err, rows: SharedRow[]) => {
      if (err) {
        reject(err);

        return;
      }
      resolve(rows);
    });
  });
}

export async function deleteSharedBySharedId(sharedId: string): Promise<void> {
  const db = await connectDB();

  return new Promise((resolve, reject) => {
    db.run(`DELETE FROM shared WHERE sharedId = ?`, [sharedId], (err) => {
      if (err) {
        reject(err);

        return;
      }
      resolve();
    });
  });
}
