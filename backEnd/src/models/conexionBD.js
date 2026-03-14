import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();
let conexion;
try {
    conexion = mysql.createPool({
        host: process.env.HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_BASE,
        port: process.env.DB_PORT,
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0
    });
} catch (error) {
    console.error(`Error al conectar a la base de datos: ${error.message}`);
}
export const db = conexion;