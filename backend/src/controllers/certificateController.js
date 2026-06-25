const sampleCertificates = [
  { id: 1, user_id: 1, course_id: 1, status: 'issued', certificate_url: '/certificates/sample.pdf' },
];

function listCertificates(req, res) {
  res.json({ certificates: sampleCertificates });
}

function generateCertificate(req, res) {
  res.status(201).json({ message: 'Certificate generated', certificate: { id: Date.now(), ...req.body } });
}

module.exports = { listCertificates, generateCertificate };
