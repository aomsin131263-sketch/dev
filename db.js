const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: '127.0.0.1',
  user: 'root',              // หรือใช้ 'admin' ก็ได้เช่นกันครับ
  password: 'bnccitconfig',
  database: 'mydb'           // <--- เปลี่ยนกลับมาใช้ 'mydb'
});

connection.connect((err) => {
  if (err) {
    console.error('เชื่อมต่อฐานข้อมูลล้มเหลว:', err.stack);
    return;
  }
  console.log('เชื่อมต่อฐานข้อมูลสำเร็จ!');
});

module.exports = connection;