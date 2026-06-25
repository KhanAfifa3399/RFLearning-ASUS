require('dotenv').config();

const app = require('./app');

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log("schedule route loaded");
  console.log(`Backend running on port ${PORT}`);
});