/* ============================================================
   STAMPA — Configuración de notificaciones por correo
   ============================================================

   Las ventas se notifican usando EmailJS (https://www.emailjs.com)
   — un servicio gratuito que permite enviar correos desde el
   navegador sin necesidad de servidor.

   ⚡ CÓMO CONFIGURARLO (una sola vez, ~5 minutos):

   1) Regístrate gratis en https://www.emailjs.com
      (200 emails/mes incluidos en el plan gratuito).

   2) Add Email Service → conecta tu Gmail / Outlook
      → copia el SERVICE ID (algo como "service_xxxxxxx").

   3) Email Templates → Create New Template.
      Pega esto en el cuerpo del template (Content):

      ---------------------------------------------------------
      Asunto:  ⚡ Nueva venta Stampa #{{order_id}} — {{customer_name}}

      Cuerpo:
      Hola Stampa,

      Se ha concretado una nueva venta en el sitio web.

      ╔═════════════════════════════════════════
      ║ PEDIDO #{{order_id}}
      ║ Fecha: {{order_date}}
      ╚═════════════════════════════════════════

      👤 CLIENTE
      Nombre:    {{customer_name}}
      Cédula:    {{customer_doc}}
      Email:     {{customer_email}}
      Teléfono:  {{customer_phone}}

      📦 ENVÍO
      {{customer_address}}
      {{customer_city}}, {{customer_dept}}
      Notas: {{customer_notes}}

      🛒 PRODUCTOS
      {{order_items}}

      💰 TOTALES
      Subtotal: {{order_subtotal}}
      Envío:    {{order_shipping}}
      TOTAL:    {{order_total}}

      💳 PAGO: {{payment_method}}

      Contacta al cliente por WhatsApp: https://wa.me/57{{customer_phone_clean}}

      — Sitio web Stampa
      ---------------------------------------------------------

      Guarda y copia el TEMPLATE ID (algo como "template_xxxxxxx").

   4) Account → General → copia tu PUBLIC KEY.

   5) Pega los 3 valores aquí abajo y cambia `enabled` a true.

   ⚠️  Si dejas `enabled: false`, la tienda funciona normalmente
       pero NO enviará correos (solo redirige a WhatsApp).

   ============================================================ */

const EMAIL_CONFIG = {
  enabled: false,                            // Cambia a true cuando termines la configuración

  serviceId:  'YOUR_EMAILJS_SERVICE_ID',     // Ej: 'service_a1b2c3d'
  templateId: 'YOUR_EMAILJS_TEMPLATE_ID',    // Ej: 'template_xy1234'
  publicKey:  'YOUR_EMAILJS_PUBLIC_KEY',     // Ej: 'AbCdEfGhIjKlMnOpQ'

  // Correo del administrador (Stampa) — destino del aviso de venta
  adminEmail: 'afwebstudioo@gmail.com',

  // Si quieres también notificar al cliente con copia, déjalo en true
  notifyCustomer: true,

  // Template opcional separado para la copia al cliente.
  // Si lo dejas vacío, se reutiliza `templateId` con asunto diferente.
  customerTemplateId: '',
};
