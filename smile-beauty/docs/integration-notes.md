# Notes d'intégration paiement

## Wave Business

- Base URL documentée : `https://api.wave.com`
- Authentification : `Authorization: Bearer <API_KEY>`
- Les clés API sont gérées dans le portail développeur Wave Business.
- Les clés ne doivent pas être utilisées côté front.

## Orange Money Web Payment

- Service réservé aux marchands Orange Money inscrits
- Nécessite un onboarding marchand et des identifiants officiels
- Flux classique : choix Orange Money -> OTP sur mobile -> validation du paiement

## Mise en production recommandée

- Héberger le front sur Vercel, Netlify ou cPanel
- Héberger le backend sur Render, Railway, VPS ou cPanel Node
- Passer les callbacks de paiement sur HTTPS
- Ajouter une base de données (PostgreSQL, MySQL ou MongoDB)
- Ajouter un back-office admin sécurisé
