import { createOrder, getOrders } from '../services/orderService.js';

export async function postOrder(req, res, next) {
  try {
    const result = await createOrder(req.body);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

export function listOrders(req, res) {
  res.json({ success: true, orders: getOrders() });
}
