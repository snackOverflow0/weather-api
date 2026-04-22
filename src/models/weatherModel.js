import { pool } from "../config/db.js";

export const saveCity = async (city, temperature, condition) => {
  const result = await pool.query(
    "INSERT INTO weather_searches (city, temperature, condition) VALUES ($1, $2, $3) RETURNING *",
    [city, temperature, condition]
  );
  return result.rows[0];
};

export const getSearchHistory = async () => {
  const result = await pool.query(
    "SELECT * FROM weather_searches ORDER BY id DESC"
  );
  return result.rows;
};