import axios from 'axios';
import { env } from '../config/env.js';

function isOrangeConfigured() {
  return Boolean(env.orangeMoney.clientId && env.orangeMoney.clientSecret && env.orangeMoney.merchantKey);
}

async function getAccessToken() {
  const credentials = Buffer.from(`${env.orangeMoney.clientId}:${env.orangeMoney.clientSecret}`).toString('base64');
  const response = await axios.post(`${env.orangeMoney.baseUrl}/oauth/v3/token`, 'grant_type=client_credentials', {
    headers: {
      Authorization: `Basic ${credentials}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      Accept: 'application/json'
    }
  });
  return response.data.access_token;
}

export async function createOrangeMoneyPayment({ orderId, amount, customer }) {
  if (!isOrangeConfigured()) {
    return {
      checkoutUrl: '',
      message: `Commande ${orderId} enregistrée. Configurez OM_CLIENT_ID, OM_CLIENT_SECRET et OM_MERCHANT_KEY pour activer Orange Money.`
    };
  }

  const token = await getAccessToken();

  const payload = {
    merchant_key: env.orangeMoney.merchantKey,
    currency: env.currency,
    order_id: orderId,
    amount,
    return_url: env.orangeMoney.returnUrl,
    cancel_url: env.orangeMoney.cancelUrl,
    notif_url: `${env.frontendUrl}/api/payments/orange-money/webhook`,
    customer: {
      name: customer.fullName,
      phone: customer.phone,
      email: customer.email || ''
    }
  };

  const response = await axios.post(`${env.orangeMoney.baseUrl}/orange-money-webpay/dev/v1/webpayment`, payload, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      Accept: 'application/json'
    }
  });

  return {
    checkoutUrl: response.data?.payment_url || response.data?.pay_token_url || '',
    providerResponse: response.data
  };
}
