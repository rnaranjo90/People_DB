// src/server.ts
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import peopleRouter from './routes/people';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/people_db';
const PORT = Number(process.env.PORT || 4000);

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

app.use('/api/people', peopleRouter);

app.get('/', (_, res) => res.send('API up -- TODO FINO'));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});