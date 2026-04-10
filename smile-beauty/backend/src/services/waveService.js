import axios from 'axios';
import { env } from '../config/env.js';

function isWaveConfigured() {
  return Boolean(env.wave.apiKey && env.wave.successUrl && env.wave.errorUrl);
}

export async function createWaveCheckout({ orderId, amount, customer }) {
  if (!isWaveConfigured()) {
    return {
      checkoutUrl: '',
      message: `Commande ${orderId} enregistrée. Configurez WAVE_API_KEY, WAVE_SUCCESS_URL et WAVE_ERROR_URL pour activer Wave.`
    };
  }

  const payload = {
    amount,
    currency: env.currency,
    error_url: env.wave.errorUrl,
    success_url: env.wave.successUrl,
    client_reference: orderId,
    meta: {
      customer_name: customer.fullName,
      customer_phone_number: customer.phone
    }
  };

  const response = await axios.post(`${env.wave.baseUrl}/v1/checkout/sessions`, payload, {
    headers: {
      Authorization: `Bearer ${env.wave.apiKey}`,
      'Content-Type': 'application/json'
    }
  });

  return {
    checkoutUrl: response.data?.wave_launch_url || response.data?.checkout_url || '',
    providerResponse: response.data
  };
}
