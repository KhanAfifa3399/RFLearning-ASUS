const sampleNotifications = [
  { id: 1, message: 'New lecture uploaded for Foundations of Quranic Learning', unread: true },
];

function listNotifications(req, res) {
  res.json({ notifications: sampleNotifications });
}

module.exports = { listNotifications };
