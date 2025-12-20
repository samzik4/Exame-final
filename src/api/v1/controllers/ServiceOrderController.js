import ServiceOrderService from '../../../domain/services/ServiceOrderService.js';

class ServiceOrderController {
  async create(req, res, next) {
    try {
      const { description } = req.body;
      const order = await ServiceOrderService.create(description);
      res.status(201).json(order);
    } catch (err) {
      next(err);
    }
  }

  async list(req, res, next) {
    try {
      const result = await ServiceOrderService.list(req.query);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async changeStatus(req, res, next) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const order = await ServiceOrderService.changeStatus(id, status);
      res.json(order);
    } catch (err) {
      next(err);
    }
  }
}

export default new ServiceOrderController();
