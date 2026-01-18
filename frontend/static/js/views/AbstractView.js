import ToastAlertSuccess from "../components/alerts/toastAlerts/toastAlertSuccess.js";
import ToastAlertError from "../components/alerts/toastAlerts/toastAlertError.js";
import ToastAlertInfo from "../components/alerts/toastAlerts/toastAlertInfo.js";
import ToastAlertWarning from "../components/alerts/toastAlerts/toastAlertWarning.js";

import InlineAlertSuccess from "../components/alerts/inlineAlerts/inlineAlertSuccess.js";
import InlineAlertError from "../components/alerts/inlineAlerts/inlineAlertError.js";
import InlineAlertInfo from "../components/alerts/inlineAlerts/inlineAlertInfo.js";
import InlineAlertWarning from "../components/alerts/inlineAlerts/inlineAlertWarning.js";

export default class AbstractView {
  constructor(params) {
    this.params = params || {};
    this.toastAlert = {
      success: (msg, options) =>
        this.#pushAlert(ToastAlertSuccess, msg, options),
      error: (msg, options) => this.#pushAlert(ToastAlertError, msg, options),
      info: (msg, options) => this.#pushAlert(ToastAlertInfo, msg, options),
      warning: (msg, options) =>
        this.#pushAlert(ToastAlertWarning, msg, options),
    };

    this.inlineAlert = {
      success: (msg, options) => InlineAlertSuccess(msg, options),
      error: (msg, options) => InlineAlertError(msg, options),
      info: (msg, options) => InlineAlertInfo(msg, options),
      warning: (msg, options) => InlineAlertWarning(msg, options),
    };
  }

  setTitle(title) {
    document.title = title;
  }

  #ensureAlertHost() {
    let host = document.getElementById("alertHost");
    if (host) return host;

    host = document.createElement("div");
    host.id = "alertHost";
    host.className = "position-fixed top-0 end-0 p-3 d-flex flex-column gap-2";
    host.style.zIndex = "9999";
    host.style.maxWidth = "420px";
    document.body.appendChild(host);

    return host;
  }

  #pushAlert(AlertFn, message, options = {}) {
    const host = this.#ensureAlertHost();

    const { html, mount } = AlertFn(message, {
      dismissible: true,
      autoClose: 3000,
      ...options,
    });

    host.insertAdjacentHTML("afterbegin", html);

    const cleanup = mount(document);

    return { cleanup };
  }

  async getHtml() {
    return "";
  }

  async init() {}

  async onMounted() {}

  async render(container) {
    if (!container) {
      throw new Error("Container não informado para render()");
    }

    container.innerHTML = await this.getHtml();

    requestAnimationFrame(() => {
      this.onMounted();
    });
  }

  async getMenu() {
    return "";
  }
}
