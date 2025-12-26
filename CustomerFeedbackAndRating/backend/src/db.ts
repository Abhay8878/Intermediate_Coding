import mysql from "mysql2/promise";

export const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Abhay@1234",// Write Your MYsql Password here
  database: "feedback_db",
  waitForConnections: true,
  connectionLimit: 10,
});
