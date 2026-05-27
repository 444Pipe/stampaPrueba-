/* ============================================================
   STAMPA — Notificaciones de venta por correo (EmailJS)
   ============================================================
   Depende de:
     - js/config.js   (EMAIL_CONFIG)
     - js/productos.js (COLORS, formatPrice)
     - EmailJS SDK cargado vía <script> en checkout.html
   ============================================================ */

const Mailer = {

  /** Inicializa EmailJS si está disponible y configurado */
  init() {
    if (typeof EMAIL_CONFIG === 'undefined') return false;
    if (!EMAIL_CONFIG.enabled) return false;
    if (typeof emailjs === 'undefined') {
      console.warn('[Mailer] SDK de EmailJS no cargó. Verifica el <script> en el HTML.');
      return false;
    }
    try {
      emailjs.init({ publicKey: EMAIL_CONFIG.publicKey });
      return true;
    } catch (e) {
      console.warn('[Mailer] init falló:', e);
      return false;
    }
  },

  /** Construye el ID corto del pedido (timestamp + 4 chars) */
  buildOrderId() {
    const ts = Date.now().toString(36).toUpperCase().slice(-6);
    const rnd = Math.random().toString(36).toUpperCase().slice(2, 6);
    return `${ts}-${rnd}`;
  },

  /** Formatea los productos como texto plano para el correo */
  formatItems(items) {
    return items.map((it, idx) => {
      const colorName = (typeof COLORS !== 'undefined' && COLORS[it.color])
        ? COLORS[it.color].name : it.color;
      return `${idx + 1}. ${it.name} — Color: ${colorName} | Talla: ${it.size} | Cant: ${it.qty} | Subtotal: ${formatPrice(it.price * it.qty)}`;
    }).join('\n');
  },

  /**
   * Envía la notificación de venta.
   *
   * @param {Object} order  - { items, customer, payment, totals, orderId }
   * @returns {Promise<{ok:boolean, orderId:string, error?:any}>}
   */
  async sendSaleNotification(order) {
    const orderId = order.orderId || Mailer.buildOrderId();

    // Si EmailJS no está activo, salimos con ok:false pero no rompemos nada
    if (!Mailer.init()) {
      console.info('[Mailer] Notificaciones deshabilitadas (EMAIL_CONFIG.enabled = false). orderId =', orderId);
      return { ok: false, orderId, error: 'email-disabled' };
    }

    const phoneClean = (order.customer.phone || '').replace(/\D/g, '');

    const params = {
      to_email:         EMAIL_CONFIG.adminEmail,
      order_id:         orderId,
      order_date:       new Date().toLocaleString('es-CO', { dateStyle: 'long', timeStyle: 'short' }),
      customer_name:    order.customer.name  || '—',
      customer_doc:     order.customer.doc   || '—',
      customer_email:   order.customer.email || '—',
      customer_phone:   order.customer.phone || '—',
      customer_phone_clean: phoneClean,
      customer_address: order.customer.address || '—',
      customer_city:    order.customer.city    || '—',
      customer_dept:    order.customer.dept    || '—',
      customer_notes:   order.customer.notes   || '—',
      payment_method:   order.payment.label    || order.payment.method,
      order_items:      Mailer.formatItems(order.items),
      order_subtotal:   formatPrice(order.totals.subtotal),
      order_shipping:   order.totals.shipping === 0 ? 'GRATIS' : formatPrice(order.totals.shipping),
      order_total:      formatPrice(order.totals.total),
    };

    try {
      // 1) Aviso al administrador
      await emailjs.send(EMAIL_CONFIG.serviceId, EMAIL_CONFIG.templateId, params);

      // 2) Copia al cliente (si tiene email y está habilitado)
      if (EMAIL_CONFIG.notifyCustomer && order.customer.email) {
        const customerParams = { ...params, to_email: order.customer.email };
        const tpl = EMAIL_CONFIG.customerTemplateId || EMAIL_CONFIG.templateId;
        try {
          await emailjs.send(EMAIL_CONFIG.serviceId, tpl, customerParams);
        } catch (e) {
          console.warn('[Mailer] Falló copia al cliente:', e);
          // no bloqueamos el flujo por esto
        }
      }
      return { ok: true, orderId };
    } catch (error) {
      console.error('[Mailer] Falló el envío al administrador:', error);
      return { ok: false, orderId, error };
    }
  },
};
