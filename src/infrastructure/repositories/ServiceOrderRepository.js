import ServiceOrder from '../../domain/entities/ServiceOrder.js';

class ServiceOrderRepository {
  create(data) {
    return ServiceOrder.create(data);
  }

  findById(id) {
    return ServiceOrder.findByPk(id);
  }

  findAll({ page = 1, limit = 10 }) {
    return ServiceOrder.findAndCountAll({
      limit,
      offset: (page - 1) * limit
    });
  }
}

export default new ServiceOrderRepository();
