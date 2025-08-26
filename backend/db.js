const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'Naveed', 
    password: '4854854854', 
    database: 'jkbanks_auction',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

async function executeQuery(sql, params) {
    try {
        const [rows, fields] = await pool.execute(sql, params);
        return rows;
    } catch (error) {
        console.error("Database query failed:", error);
        throw error;
    }
}

function closeConnection() {
    console.log('Closing database connection pool.');
    pool.end();
}

module.exports = { executeQuery, closeConnection };