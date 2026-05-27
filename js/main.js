/* ============================================================
   STAMPA — Carrito (localStorage) + UI compartida
   ============================================================ */

const CART_KEY = 'stampa_cart_v1';

const Cart = {
  read() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
    catch { return []; }
  },
  write(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    Cart.updateBadge();
  },
  add(item) {
    const items = Cart.read();
    const key = `${item.id}|${item.color}|${item.size}`;
    const existing = items.find((i) => `${i.id}|${i.color}|${i.size}` === key);
    if (existing) existing.qty += item.qty;
    else items.push(item);
    Cart.write(items);
  },
  setQty(idx, qty) {
    const items = Cart.read();
    if (!items[idx]) return;
    items[idx].qty = Math.max(1, qty);
    Cart.write(items);
  },
  remove(idx) {
    const items = Cart.read();
    items.splice(idx, 1);
    Cart.write(items);
  },
  clear() {
    localStorage.removeItem(CART_KEY);
    Cart.updateBadge();
  },
  total() {
    return Cart.read().reduce((sum, i) => sum + i.price * i.qty, 0);
  },
  count() {
    return Cart.read().reduce((sum, i) => sum + i.qty, 0);
  },
  updateBadge() {
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = Cart.count();
    });
  },
};

/* ------------------------------------------------------------ */

function showToast(message) {
  let t = document.querySelector('.toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = message;
  requestAnimationFrame(() => t.classList.add('show'));
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => t.classList.remove('show'), 2400);
}

/* ------------------------------------------------------------ */

function buildHeader(activePage) {
  const headerEl = document.getElementById('site-header');
  if (!headerEl) return;
  headerEl.innerHTML = `
    <header class="header">
      <nav class="nav">
        <a href="index.html" class="brand">
          <img src="statics/logo.jpeg" alt="Stampa logo"/>
          <span>Stampa</span>
        </a>
        <button class="menu-toggle" aria-label="Menú">☰</button>
        <ul class="nav-links" id="nav-links">
          <li><a href="index.html" ${activePage==='home'?'style="color:var(--pink)"':''}>Inicio</a></li>
          <li><a href="index.html#catalogo" ${activePage==='catalog'?'style="color:var(--pink)"':''}>Catálogo</a></li>
          <li><a href="index.html#nosotros">Nosotros</a></li>
          <li><a href="index.html#contacto">Contacto</a></li>
          <li>
            <a href="carrito.html" class="cart-btn">
              🛒 <span>Carrito</span>
              <span class="cart-count" data-cart-count>0</span>
            </a>
          </li>
        </ul>
      </nav>
    </header>`;
  const toggle = headerEl.querySelector('.menu-toggle');
  const links = headerEl.querySelector('#nav-links');
  toggle.addEventListener('click', () => links.classList.toggle('open'));
}

function buildFooter() {
  const footerEl = document.getElementById('site-footer');
  if (!footerEl) return;
  footerEl.innerHTML = `
    <footer class="footer" id="contacto">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="brand">
            <img src="statics/logo.jpeg" alt="Stampa logo"/>
            <span>Stampa</span>
          </a>
          <p>Camisetas estampadas con actitud. Diseños únicos, calidad de impresión y envío a toda Colombia.</p>
        </div>
        <div>
          <h4>Tienda</h4>
          <ul>
            <li><a href="index.html#catalogo">Catálogo</a></li>
            <li><a href="index.html#destacados">Destacados</a></li>
            <li><a href="carrito.html">Mi carrito</a></li>
          </ul>
        </div>
        <div>
          <h4>Ayuda</h4>
          <ul>
            <li><a href="#" onclick="event.preventDefault();showToast('Próximamente')">Guía de tallas</a></li>
            <li><a href="#" onclick="event.preventDefault();showToast('Próximamente')">Envíos</a></li>
            <li><a href="#" onclick="event.preventDefault();showToast('Próximamente')">Cambios y devoluciones</a></li>
          </ul>
        </div>
        <div>
          <h4>Contacto</h4>
          <ul>
            <li><a href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener">📱 322 938 3619</a></li>
            <li><a href="mailto:hola@stampa.co">✉️ hola@stampa.co</a></li>
            <li><a href="#" onclick="event.preventDefault();showToast('Próximamente')">📍 Bogotá, Colombia</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        MÚSICA <span>·</span> ACTITUD <span>·</span> ESTILO
        <div style="margin-top:10px;letter-spacing:1px;font-family:var(--font-body);text-transform:none;color:var(--ink-dim);font-size:12px">
          © Stampa Personalizados ${new Date().getFullYear()}. Todos los derechos reservados.
        </div>
      </div>
    </footer>`;
}

/* ------------------------------------------------------------
   WhatsApp helpers
   ------------------------------------------------------------ */

function buildWhatsappURL(message) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

function cartToWhatsappMessage(extra) {
  const items = Cart.read();
  if (!items.length) return '';
  const lines = items.map((i, idx) => {
    const colorName = (typeof COLORS !== 'undefined' && COLORS[i.color]) ? COLORS[i.color].name : i.color;
    return `${idx + 1}. *${i.name}* (Color: ${colorName} | Talla: ${i.size}) × ${i.qty} — $${(i.price * i.qty).toLocaleString('es-CO')}`;
  });
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  let msg = `¡Hola Stampa! 🔥\nQuiero confirmar mi pedido:\n\n${lines.join('\n')}\n\n*Total: $${total.toLocaleString('es-CO')}*`;
  if (extra) msg += `\n\n${extra}`;
  return msg;
}

/* ------------------------------------------------------------
   Init en cada página
   ------------------------------------------------------------ */

document.addEventListener('DOMContentLoaded', () => {
  Cart.updateBadge();
});
