const CART_KEY = 'smile_beauty_cart';
const WA_NUMBER = '2250779743797';

const formatPrice = value => `${new Intl.NumberFormat('fr-FR').format(value)} FCFA`;
const getCart = () => JSON.parse(localStorage.getItem(CART_KEY) || '[]');
const saveCart = cart => localStorage.setItem(CART_KEY, JSON.stringify(cart));
const findProduct = id => PRODUCTS.find(p => p.id === id);

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('#cartCount').forEach(el => el.textContent = count);
}

function addToCart(id) {
  const cart = getCart();
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ id, quantity: 1 });
  saveCart(cart);
  updateCartCount();
  alert('Article ajouté au panier.');
}

function removeFromCart(id) {
  const cart = getCart().filter(item => item.id !== id);
  saveCart(cart);
  updateCartCount();
  renderCartPage();
  renderCheckoutPage();
}

function buildWhatsAppMessage(cartItems, customer = null) {
  const lines = ['Bonjour Smile Beauty, je souhaite commander :', ''];
  cartItems.forEach(item => lines.push(`- ${item.name} x${item.quantity} — ${formatPrice(item.price * item.quantity)}`));
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  lines.push('', `Total estimé : ${formatPrice(total)}`);
  if (customer) {
    lines.push('', `Nom : ${customer.fullName || ''}`, `Téléphone : ${customer.phone || ''}`, `Ville : ${customer.city || ''}`, `Adresse : ${customer.address || ''}`, `Paiement : ${customer.paymentMethod || ''}`);
  }
  return encodeURIComponent(lines.join('\n'));
}

function createProductCard(product) {
  return `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <div class="product-body">
        <div class="product-top">
          <div>
            <div class="product-title">${product.name}</div>
            <small>Taille ${product.size}</small>
          </div>
          <div class="price">${formatPrice(product.price)}</div>
        </div>
        <div class="product-actions">
          <button class="btn btn-primary" onclick="addToCart(${product.id})">Ajouter</button>
          <a class="btn btn-secondary" target="_blank" href="https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Bonjour Smile Beauty, je veux la robe : ${product.name}`)}">WhatsApp</a>
        </div>
      </div>
    </article>`;
}

function renderFeaturedProducts() {
  const container = document.getElementById('featuredProducts');
  if (!container) return;
  container.innerHTML = PRODUCTS.slice(0, 6).map(createProductCard).join('');
}

function renderShopProducts() {
  const container = document.getElementById('shopProducts');
  if (!container) return;

  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');
  const sortFilter = document.getElementById('sortFilter');

  const render = () => {
    let items = [...PRODUCTS];
    const search = (searchInput?.value || '').toLowerCase().trim();
    const category = categoryFilter?.value || 'all';
    const sort = sortFilter?.value || 'default';

    if (search) items = items.filter(item => item.name.toLowerCase().includes(search));
    if (category !== 'all') items = items.filter(item => item.category === category);
    if (sort === 'price-asc') items.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') items.sort((a, b) => b.price - a.price);

    container.innerHTML = items.map(createProductCard).join('') || '<div class="empty-state">Aucun produit trouvé.</div>';
  };

  [searchInput, categoryFilter, sortFilter].forEach(el => el && el.addEventListener('input', render));
  render();
}

function getDetailedCartItems() {
  return getCart().map(item => ({ ...findProduct(item.id), quantity: item.quantity })).filter(Boolean);
}

function renderCartPage() {
  const cartContainer = document.getElementById('cartItems');
  if (!cartContainer) return;
  const items = getDetailedCartItems();
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById('subtotal').textContent = formatPrice(subtotal);

  if (!items.length) {
    cartContainer.innerHTML = '<div class="empty-state">Votre panier est vide.</div>';
    return;
  }

  cartContainer.innerHTML = items.map(item => `
    <div class="cart-row">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h3>${item.name}</h3>
        <p>Quantité : ${item.quantity}</p>
        <strong>${formatPrice(item.price * item.quantity)}</strong>
      </div>
      <button class="btn btn-secondary" onclick="removeFromCart(${item.id})">Retirer</button>
    </div>
  `).join('');

  const whatsappBtn = document.getElementById('whatsappOrderBtn');
  if (whatsappBtn) {
    whatsappBtn.onclick = () => {
      window.open(`https://wa.me/${WA_NUMBER}?text=${buildWhatsAppMessage(items)}`, '_blank');
    };
  }
}

async function initializePayment(payload) {
  const message = document.getElementById('paymentMessage');
  message.textContent = 'Traitement en cours...';

  if (payload.paymentMethod === 'whatsapp') {
    window.open(`https://wa.me/${WA_NUMBER}?text=${buildWhatsAppMessage(getDetailedCartItems(), payload)}`, '_blank');
    message.textContent = 'Redirection vers WhatsApp effectuée.';
    return;
  }

  try {
    const response = await fetch('http://localhost:4000/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customer: payload, items: getDetailedCartItems() })
    });
    const data = await response.json();

    if (!response.ok) throw new Error(data.message || 'Erreur serveur');

    if (data.checkoutUrl) {
      message.textContent = 'Commande créée. Redirection vers la page de paiement...';
      window.location.href = data.checkoutUrl;
      return;
    }

    message.textContent = data.message || 'Commande enregistrée. Intégration finale à configurer.';
  } catch (error) {
    message.textContent = `Erreur : ${error.message}`;
  }
}

function renderCheckoutPage() {
  const checkoutItems = document.getElementById('checkoutItems');
  if (!checkoutItems) return;
  const items = getDetailedCartItems();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById('checkoutTotal').textContent = formatPrice(total);
  checkoutItems.innerHTML = items.map(item => `<div class="summary-line"><span>${item.name} x${item.quantity}</span><strong>${formatPrice(item.price * item.quantity)}</strong></div>`).join('') || '<div class="empty-state">Panier vide.</div>';

  const form = document.getElementById('checkoutForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      initializePayment(payload);
    });
  }
}

function bindContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(form).entries());
    const message = encodeURIComponent(`Bonjour Smile Beauty,%0A%0ANom: ${payload.name}%0ATéléphone: ${payload.phone}%0AEmail: ${payload.email || '-'}%0A%0AMessage:%0A${payload.message}`);
    window.open(`https://wa.me/${WA_NUMBER}?text=${message}`, '_blank');
  });
}

function initMenu() {
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');
  if (!menuBtn || !nav) return;
  menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
}

updateCartCount();
renderFeaturedProducts();
renderShopProducts();
renderCartPage();
renderCheckoutPage();
bindContactForm();
initMenu();
