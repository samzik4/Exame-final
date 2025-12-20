import { sequelize } from './sequelize.js';

export async function connectDatabase() {
  try {
    await sequelize.authenticate();
    console.log('Banco de dados conectado com sucesso');
  } catch (error) {
    console.error('Erro ao conectar no banco:', error.message);
    process.exit(1);
  }
}
