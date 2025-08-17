var mysql = require('mysql2');
const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    database: "basic",
    password: ""

})
pool.execute(sql.,)
module.exports = pool;
