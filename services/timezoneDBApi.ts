import { db } from '../db/timezonesDatabase'
import { Timezone } from './timezoneApi'

export async function saveTimezones(zones: Timezone[]) {
  await db.transaction(async tx => {
    await tx.execute(`DELETE FROM timezones;`)

    const sql = `
      INSERT INTO timezones (
        zoneName, countryCode, countryName, gmtOffset
      ) VALUES (?, ?, ?, ?);
    `
    await Promise.all(zones.map(async zone => {
        return await tx.execute(sql, [
            zone.zoneName,
            zone.countryCode ?? null,
            zone.countryName ?? null,
            zone.gmtOffset ?? null,
        ])
    }))
  })
}

export async function getAllTimezones(): Promise<Timezone[]> {
  const res = await db.execute(`
    SELECT
      zoneName, countryCode, countryName, gmtOffset
    FROM timezones
    ORDER BY countryName ASC;
  `)

  return (res.rows ?? []) as Timezone[]
}
