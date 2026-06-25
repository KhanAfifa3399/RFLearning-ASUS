const sampleBooks = [
  { id: 1, title: 'The Basics of Tajweed', author: 'Dr. A. Rahman', price: 0 },
  { id: 2, title: 'Daily Quran Reflection', author: 'S. Yusuf', price: 0 },
];

function listBooks(req, res) {
  res.json({ books: sampleBooks });
}

module.exports = { listBooks };
