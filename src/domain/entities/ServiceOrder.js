import { DataTypes } from 'sequelize';
import { sequelize } from '../../infrastructure/database/sequelize.js';
import OrderStatus from '../enums/OrderStatus.js';

const ServiceOrder = sequelize.define('ServiceOrder', {
  description: DataTypes.STRING,
  status: {
    type: DataTypes.STRING,
    defaultValue: OrderStatus.CRIADA
  }
});

export default ServiceOrder;
