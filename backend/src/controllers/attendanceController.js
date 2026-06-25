const sampleAttendance = [
  { id: 1, user_id: 1, date: '2026-06-15', status: 'present' },
  { id: 2, user_id: 1, date: '2026-06-14', status: 'late' },
];

function listAttendance(req, res) {
  res.json({ attendance: sampleAttendance });
}

function markAttendance(req, res) {
  res.status(201).json({ message: 'Attendance marked', record: { ...req.body, id: Date.now() } });
}

module.exports = { listAttendance, markAttendance };
