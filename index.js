import express from 'express';
import dotenv from 'dotenv';
import router from './routes/songs.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use('/api/songs', router);

app.get('/', (req, res) => res.send('🎶 Songbase API running!'));

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
