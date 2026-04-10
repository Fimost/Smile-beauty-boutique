import { nanoid } from 'nanoid';
import { createWaveCheckout } from './waveService.js';
import { createOrangeMoneyPayment } from './orangeMoneyService.js';

const orders = [];

function calculateTotal(items = []) {
  return items.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0), 0);
}

export async function createOrder({ customer, items }) {
  if (!customer || !items?.length) {
    const error = new Error('Client ou panier manquant.');
    error.status = 400;
    throw error;
  }

  const amount = calculateTotal(items);
  const orderId = `SB-${nanoid(10).toUpperCase()}`;

  const baseOrder = {
    orderId,
    customer,
    items,
    amount,
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  let paymentResult = { checkoutUrl: '', message: 'Commande enregistrée.' };

  if (customer.paymentMethod === 'wave') {
    paymentResult = await createWaveCheckout({ orderId, amount, customer });
  } else if (customer.paymentMethod === 'orange-money') {
    paymentResult = await createOrangeMoneyPayment({ orderId, amount, customer });
  }

  const order = { ...baseOrder, paymentResult };
  orders.push(order);

  return {
    success: true,
    orderId,
    amount,
    checkoutUrl: paymentResult.checkoutUrl,
    message: paymentResult.message || 'Commande créée avec succès.'
  };
}

export function getOrders() {
  return orders;
}
