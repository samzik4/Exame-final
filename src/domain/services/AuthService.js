import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import UserRepository from '../../infrastructure/repositories/UserRepository.js';
import AppError from '../../shared/errors/AppError.js';

class AuthService {
  async authenticate(email, password) {
    const user = await UserRepository.findByEmail(email);
    if (!user) {
      throw new AppError('Credenciais inválidas', 401);
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      throw new AppError('Credenciais inválidas', 401);
    }

    return jwt.sign(
      { sub: user.id, role: user.role },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '1h' }
    );
  }
}

export default new AuthService();
