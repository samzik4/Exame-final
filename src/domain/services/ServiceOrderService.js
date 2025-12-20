import ServiceOrderRepository from '../../infrastructure/repositories/ServiceOrderRepository.js';
import { canChangeStatus } from '../rules/OrderStatusRules.js';
import AppError from '../../shared/errors/AppError.js';


class ServiceOrderService {
  async create(description) {
    return ServiceOrderRepository.create({ description });
  }

  async list(params) {
    return ServiceOrderRepository.findAll(params);
  }

  async changeStatus(id, newStatus) {
    const order = await ServiceOrderRepository.findById(id);
    if (!order) throw new Error('Ordem não encontrada');

    if (!canChangeStatus(order.status, newStatus)) {
      throw new Error('Transição de status inválida');
    }

    order.status = newStatus;
    await order.save();
    return order;
  }
}

export default new ServiceOrderService();
