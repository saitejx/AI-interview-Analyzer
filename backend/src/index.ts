import express from 'express'; // Trigger restart for port 5001
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import morgan from 'morgan';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

import interviewRoutes from './routes/interview.routes';
import evaluateRoutes from './routes/evaluate.routes';

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/interviews', interviewRoutes);
app.use('/api/evaluate', evaluateRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
