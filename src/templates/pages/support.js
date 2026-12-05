const { t, esc } = require('../html');
const { pageHeader } = require('./services');

// صفحة الدعم الفني لعملاء خدمة Odoo المتعاقدين.
// الطلب بيروح لـ /mft/form/support في أودو، واللي بيوجّهه لفريق العميل
// حسب الكود في الرابط (?client=epcw). الكود بيتقرأ في main.js مش هنا،
// لأن سياسة أمان المحتوى بتمنع أي سكربت داخل الصفحة (script-src 'self').
module.exports = function support(ctx) {
  const C = ctx.c.support;
  const F = C.form;
  const cfg = ctx.config;
  const endpoint = cfg.supportEndpoint || '';
  const modules = F.modules.map((m) => `<option value="${esc(m)}">${esc(m)}</option>`).join('');
  const priorities = F.priorities
    .map((p) => `<option value="${esc(p.value)}"${p.value === 'normal' ? ' selected' : ''}>${esc(p.label)}</option>`)
    .join('');
  const phones = cfg.contact.phones
    .map((p) => `<li><a href="tel:${esc(p.tel)}" class="lat">${esc(p.display)}</a></li>`)
    .join('');
  const wa = cfg.contact.whatsapp.replace(/[^0-9]/g, '');

  const body = `${pageHeader(ctx, C.page, [{ label: ctx.c.ui.breadcrumbHome, href: '' }, { label: C.page.eyebrow }])}
<section class="section">
  <div class="container contact-grid">
    <form class="lead-form card" id="support-form" novalidate
          data-endpoint="${esc(endpoint)}" data-lang="${ctx.lang}" aria-labelledby="support-form-title">
      <h2 id="support-form-title">${t(F.heading)}</h2>
      <p class="form-status" role="status" aria-live="polite"
         data-success="${esc(F.success)}" data-error="${esc(F.error)}"
         data-sending="${esc(F.sending)}" data-busy="${esc(F.busy)}"></p>

      <div class="field">
        <label for="s-subject">${t(F.subject)} <span class="req" aria-hidden="true">*</span></label>
        <input id="s-subject" name="subject" type="text" maxlength="200" required
               data-required="${esc(F.required)}" placeholder="${esc(F.subjectHint)}">
      </div>
      <div class="field-row">
        <div class="field">
          <label for="s-email">${t(F.email)} <span class="req" aria-hidden="true">*</span></label>
          <input id="s-email" name="email" type="email" autocomplete="email" inputmode="email" required
                 data-required="${esc(F.required)}" data-invalid="${esc(F.invalidEmail)}" dir="ltr">
        </div>
        <div class="field">
          <label for="s-name">${t(F.name)}</label>
          <input id="s-name" name="name" type="text" autocomplete="name" maxlength="120">
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <label for="s-phone">${t(F.phone)}</label>
          <input id="s-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" dir="ltr">
        </div>
        <div class="field">
          <label for="s-module">${t(F.module)}</label>
          <select id="s-module" name="module">
            <option value="">${esc(F.modulePlaceholder)}</option>
            ${modules}
          </select>
        </div>
      </div>
      <div class="field">
        <label for="s-priority">${t(F.priority)}</label>
        <select id="s-priority" name="priority">${priorities}</select>
        <span class="hint">${t(F.priorityHint)}</span>
      </div>
      <div class="field">
        <label for="s-message">${t(F.message)}</label>
        <textarea id="s-message" name="message" rows="6" maxlength="4000" aria-describedby="s-message-hint"></textarea>
        <span class="hint" id="s-message-hint">${t(F.messageHint)}</span>
      </div>
      <div class="hp" aria-hidden="true">
        <label for="s-website">${t(F.honeypotLabel)}</label>
        <input id="s-website" name="website" type="text" tabindex="-1" autocomplete="off">
      </div>
      <button class="btn btn-primary btn-lg" type="submit">${t(F.submit)}</button>
    </form>

    <aside class="contact-details" aria-labelledby="support-details-title">
      <h2 id="support-details-title">${t(C.details.title)}</h2>
      <dl>
        <dt>${t(C.details.emailLabel)}</dt>
        <dd><a href="mailto:${esc(cfg.supportEmail)}" class="lat">${esc(cfg.supportEmail)}</a></dd>
        <dt>${t(C.details.phoneLabel)}</dt>
        <dd><ul class="plain">${phones}</ul></dd>
        <dt>${t(C.details.whatsappLabel)}</dt>
        <dd><a href="https://wa.me/${esc(wa)}" rel="noopener" target="_blank" class="btn btn-navy btn-sm wa-btn">${t(C.details.whatsappCta)}</a></dd>
        <dt>${t(C.details.portalLabel)}</dt>
        <dd><p>${t(C.details.portal)}</p>
            <p><a class="btn btn-ghost btn-sm" href="${esc(cfg.portalUrl)}" rel="noopener" target="_blank">${t(C.details.portalCta)}</a></p></dd>
        <dt>${t(C.details.slaLabel)}</dt>
        <dd>${t(C.details.sla)}</dd>
      </dl>
      <p class="muted">${t(C.details.scope)}</p>
    </aside>
  </div>
</section>`;

  return {
    title: C.title,
    description: C.description,
    body,
    bodyClass: 'page-contact page-support',
    noindex: true,
    motion: false,
  };
};
