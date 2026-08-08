require('dotenv').config();

const express = require('express');
const cors = require('cors');


const mongoose = require('mongoose');
const database = 'mongodb+srv://tdhaidang201004_db_user:hTNYncI1vaE4pHSM@cluster0.atq91se.mongodb.net/vocab-builder?appName=Cluster0';


const vocabRoute = require('./api/routes/vocabRoute');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Atlas connected'))
  .catch((err) => console.log('Connection error:', err));

app.use('/api/vocabs', vocabRoute);

const PORT =  3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});