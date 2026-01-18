export default function InlineAlertBase({
  type = "info", // success | danger | warning | info
  icon = "info-circle-fill",
  title = "",
  message = "",
  dismissible = true,
  autoClose = 0, // ms (0 = não fecha sozinho)
  id = `alert-${Math.random().toString(36).slice(2)}`,
  className = "", // extra classes
} = {}) {
  const closeBtn = dismissible
    ? `
      <button
        type="button"
        class="btn-close ms-auto"
        data-alert-close="${id}"
        aria-label="Fechar"
      ></button>`
    : "";

  const titleHtml = title ? `<div class="fw-semibold mb-1">${title}</div>` : "";

  const html = `
    <div
      id="${id}"
      class="alert alert-${type} d-flex align-items-start gap-3 shadow-sm fade show ${className}"
      role="alert"
      data-alert-root
    >
      <i class="bi bi-${icon} fs-4"></i>

      <div class="flex-grow-1 small">
        ${titleHtml}
        <div>${message}</div>
      </div>

      ${closeBtn}
    </div>
  `;

  const mount = (root = document) => {
    const alertEl = root.querySelector(`#${id}`);
    if (!alertEl) return () => {};

    const close = () => {
      // animação simples (Bootstrap-like)
      alertEl.classList.remove("show");
      setTimeout(() => alertEl.remove(), 150);
    };

    const btn = alertEl.querySelector("[data-alert-close]");
    if (btn) btn.addEventListener("click", close);

    let timer = null;
    if (autoClose > 0) timer = setTimeout(close, autoClose);

    return () => {
      if (btn) btn.removeEventListener("click", close);
      if (timer) clearTimeout(timer);
    };
  };

  // Helper pra inserir em qualquer container (elemento ou selector)
  const renderInto = (container, { prepend = true } = {}) => {
    const el =
      typeof container === "string"
        ? document.querySelector(container)
        : container;

    if (!el) {
      // não quebra tua tela se esquecer de passar container
      return { cleanup: () => {} };
    }

    if (prepend) el.insertAdjacentHTML("afterbegin", html);
    else el.insertAdjacentHTML("beforeend", html);

    const cleanup = mount(document);
    return { cleanup };
  };

  return { html, mount, renderInto, id };
}

