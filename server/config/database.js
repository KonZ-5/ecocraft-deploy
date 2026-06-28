import mysql2 from "mysql2"; // Kembali menggunakan mysql2 standar di baris ini
import dotenv from "dotenv";

dotenv.config();

const pool = mysql2.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 3306, // Tetap pertahankan port dinamis cloud
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    // Tetap gunakan SSL agar lolos otentikasi server Linux cloud
    ssl: {
        rejectUnauthorized: false
    }
});

// Jalankan fungsi cek koneksi awal
pool.getConnection((err, connection) => {
    if (err) {
        console.error("Gagal koneksi database:", err.message);
    } else {
        console.log(`Database cloud ${process.env.DB_NAME} berhasil terhubung!`);
        connection.release();
    }
});

// Ini variabel yang dicari dan di-import oleh controller Anda!
const promisePool = pool.promise();

export default pool; // Diekspektasikan sebagai 'db' di controller
export { promisePool }; // Diekspektasikan sebagai '{ promisePool }'