const express = require('express');
const dotenv = require('dotenv');
const { initializeDB } = require('./config/db.js');
const schoolRoutes = require('./routes/schoolRoutes.js');


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'School Management API is running!',
    endpoints: {
      addSchool: 'POST /addSchool',
      listSchools: 'GET /listSchools?latitude={lat}&longitude={lon}',
    },
  });
});


app.use('/', schoolRoutes);


app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `404 - Path not found`,
  });
});


app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    message: 'Something went wrong on the server',
  });
});


async function startServer() {
  await initializeDB();
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
