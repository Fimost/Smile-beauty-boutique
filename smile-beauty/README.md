# Smile Beauty

Projet e-commerce pour une boutique de robes avec :

- Frontend vitrine + boutique + panier + checkout
- Commande directe via WhatsApp
- Backend Express prêt pour Wave et Orange Money
- Structure simple à déployer et personnaliser

## Structure

- `frontend/` : site web
- `backend/` : API Node.js / Express
- `docs/` : notes d'intégration

## Lancer le frontend

Le frontend est statique. Ouvre `frontend/index.html` avec une extension de serveur local, par exemple Live Server sur VS Code.

## Lancer le backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

## À configurer avant production

1. Remplacer le logo `frontend/assets/img/logo-placeholder.svg` par ton vrai logo Smile Beauty.
2. Modifier les produits dans `frontend/assets/js/products.js`.
3. Renseigner les identifiants marchands dans `backend/.env`.
4. Ajuster les URLs de retour et de succès selon ton domaine.

## Paiements

### Wave
Wave Business utilise des clés API secrètes côté serveur. La clé ne doit jamais être exposée côté client.

### Orange Money
Orange Money Web Payment / M Payment est destiné aux marchands inscrits et nécessite un onboarding officiel avant mise en production.

## Important

Le projet contient une intégration **prête à brancher**, mais pas de vrais identifiants. Sans compte marchand actif et sans clés officielles, aucun assistant ne peut livrer une mise en production réellement fonctionnelle et honnête.
