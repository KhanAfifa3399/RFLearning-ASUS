const samplePayments = [
  { id: 1, user_id: 1, amount: 0, status: 'paid', method: 'free_access' },
];

function listPayments(req, res) {
  res.json({ payments: samplePayments });
}

function createPayment(req, res) {
  res.status(201).json({ message: 'Payment recorded', payment: { id: Date.now(), ...req.body } });
}

module.exports = { listPayments, createPayment };
