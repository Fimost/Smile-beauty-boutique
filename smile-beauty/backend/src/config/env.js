import dotenv from 'dotenv';
dotenv.config();

export const env = {
  port: process.env.PORT || 4000,
  frontendUrl: process.env.FRONTEND_URL || 'http://127.0.0.1:5500',
  whatsappNumber: process.env.WHATSAPP_NUMBER || '2250779743797',
  currency: process.env.CURRENCY || 'XOF',
  wave: {
    apiKey: process.env.WAVE_API_KEY || '',
    baseUrl: process.env.WAVE_BASE_URL || 'https://api.wave.com',
    successUrl: process.env.WAVE_SUCCESS_URL || '',
    errorUrl: process.env.WAVE_ERROR_URL || ''
  },
  orangeMoney: {
    clientId: process.env.OM_CLIENT_ID || '',
    clientSecret: process.env.OM_CLIENT_SECRET || '',
    merchantKey: process.env.OM_MERCHANT_KEY || '',
    baseUrl: process.env.OM_BASE_URL || 'https://api.orange.com',
    returnUrl: process.env.OM_RETURN_URL || '',
    cancelUrl: process.env.OM_CANCEL_URL || ''
  }
};
