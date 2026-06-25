const sampleClasses = [
  { id: 1, title: 'Quran Recitation Circle', start_time: '18:00', status: 'scheduled' },
];

function listLiveClasses(req, res) {
  res.json({ liveClasses: sampleClasses });
}

function createLiveClass(req, res) {
  res.status(201).json({ message: 'Live class scheduled', liveClass: { id: Date.now(), ...req.body } });
}

module.exports = { listLiveClasses, createLiveClass };
