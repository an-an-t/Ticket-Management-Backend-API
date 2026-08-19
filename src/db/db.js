import mysql from "mysql2/promise";


import { config } from "../config/env.js"

export const pool = mysql.createPool({
    host: config.DB_HOST,
    user: config.DB_USER,
    database: config.DB_NAME,
    password: config.DB_PASSWORD,
    port: config.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
})

export const dbRunning = async () => {
    try {
        await pool.getConnection();
        console.log("Database connected successfully");
    } catch (error) {
        console.log(error);
    }
}

