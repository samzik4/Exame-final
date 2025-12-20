import express from 'express';
import apiV1 from './api/v1/routes/index.js';

const app = express();

app.use(express.json());
app.use('/api/v1', apiV1);

app.use((err, req, res, next) => {
  if (err.statusCode) {
    return res.status(err.statusCode).json({
      error: err.message
    });
  }

  console.error(err);

  res.status(500).json({
    error: 'Erro interno do servidor'
  });
});

export default app;
