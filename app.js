require('dotenv').config();
const express = require('express');
const db = require('./db');
const path = require('path');

const app = express();
app.use(express.json());

// 정적 파일 제공
app.use(express.static(path.join(__dirname, 'public')));

// 학생 출석 조회
app.get('/attendance/:studentId', (req, res) => {
  const studentId = req.params.studentId;
  const query = `
    SELECT attendance_date, status
    FROM attendance
    WHERE student_id = ?
    ORDER BY attendance_date
  `;
  db.query(query, [studentId], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// 교수 출석 등록
app.post('/attendance', (req, res) => {
  const { student_id, attendance_date, status } = req.body;
  const query = `
    INSERT INTO attendance (student_id, attendance_date, status)
    VALUES (?, ?, ?)
    ON DUPLICATE KEY UPDATE status = ?
  `;
  db.query(query, [student_id, attendance_date, status, status], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: '출석 등록 완료', results });
  });
});

app.listen(3000, () => {
  console.log('🚀 Server running on port 3000');
});
