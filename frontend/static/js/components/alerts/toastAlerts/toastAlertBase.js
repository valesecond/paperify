export default function AlertBase({
  type = "info", // success | danger | warning | info
  icon = "info-circle-fill",
  title = "",
  message = "",
  dismissible = true,
  autoClose = 0, // ms (0 = não fecha sozinho)
  id = `alert-${Math.random().toString(36).slice(2)}`,
}) {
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
      class="alert alert-${type} d-flex align-items-start gap-3 shadow-sm fade show"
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
      alertEl.classList.remove("show");
      alertEl.classList.add("fade");
      setTimeout(() => alertEl.remove(), 200);
    };

    const btn = alertEl.querySelector("[data-alert-close]");
    if (btn) btn.addEventListener("click", close);

    let timer = null;
    if (autoClose > 0) {
      timer = setTimeout(close, autoClose);
    }

    // cleanup
    return () => {
      if (btn) btn.removeEventListener("click", close);
      if (timer) clearTimeout(timer);
    };
  };

  return { html, mount };
}
