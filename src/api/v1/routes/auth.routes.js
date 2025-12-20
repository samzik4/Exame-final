import { Router } from 'express';
import AuthService from '../../../domain/services/AuthService.js';

const router = Router();

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const token = await AuthService.authenticate(email, password);
    res.json({ token });
  } catch (err) {
    next(err);
  }
});

export default router;
