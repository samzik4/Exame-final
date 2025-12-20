import OrderStatus from '../enums/OrderStatus.js';

const transitions = {
  CRIADA: [OrderStatus.AGENDADA, OrderStatus.CANCELADA],
  AGENDADA: [OrderStatus.EM_EXECUCAO, OrderStatus.CANCELADA],
  EM_EXECUCAO: [OrderStatus.CONCLUIDA],
  CONCLUIDA: [],
  CANCELADA: []
};

export function canChangeStatus(from, to) {
  return transitions[from]?.includes(to);
}
