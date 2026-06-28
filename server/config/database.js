import mysql2 from "mysql2/promise"; // Menggunakan versi promise agar sinkron dengan async/await
import dotenv from "dotenv";

dotenv.config();

const pool = mysql2.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 3306, //  WAJIB DIGUNAKAN UNTUK RAILWAY
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    //  WAJIB UNTUK OTENTIKASI DATABASE DI SERVER CLOUD
    ssl: {
        rejectUnauthorized: false
    }
});

// Test koneksi menggunakan async/await karena sudah menggunakan mysql2/promise
(async () => {
    try {
        const connection = await pool.getConnection();
        console.log(`Database cloud ${process.env.DB_NAME || 'railway'} berhasil terhubung!`);
        connection.release();
    } catch (err) {
        console.error("Gagal koneksi database:", err.message);
    }
})();

export default pool;