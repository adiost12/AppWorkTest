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
    Promise.all(zones.map(z => {
        return tx.execute(sql, [
            z.zoneName,
            z.countryCode ?? null,
            z.countryName ?? null,
            z.gmtOffset ?? null,
        ])
    }))
    // for (const z of zones) {
    //   await tx.execute(sql, [
    //     z.zoneName,
    //     z.countryCode ?? null,
    //     z.countryName ?? null,
    //     z.gmtOffset ?? null,
    //   ])
    // }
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
