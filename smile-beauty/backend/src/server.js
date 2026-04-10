import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env.js';
import orderRoutes from './routes/orderRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.json({
    success: true,
    name: 'Smile Beauty API',
    status: 'online'
  });
});

app.use('/api/orders', orderRoutes);

app.use(errorHandler);

app.listen(env.port, () => {
  console.log(`Smile Beauty backend running on http://localhost:${env.port}`);
});
