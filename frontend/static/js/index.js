import Login from "./views/auth/login.js";
import Register from "./views/auth/register.js";
import ForgotPassword from "./views/auth/forgotPassword.js";
import ResetPassword from "./views/auth/resetPassword.js";

import Erro404 from "./views/errors/erro404.js";
import Erro500 from "./views/errors/erro500.js";

import TwoFactorPasskey from "./views/security/twoFactorPasskey.js";
import TwoFactorSetupPasskey from "./views/security/twoFactorSetupPasskey.js";
import TwoFactorTotp from "./views/security/twoFactorTotp.js";
import TwoFactorSetupTotp from "./views/security/twoFactorSetupTotp.js";
import TwoFactorRecovery from "./views/security/twoFactorRecovery.js";
import TestAlerts from "./views/test/testAlerts.js";

let loadingTimer = null;

const pathToRegex = (path) =>
  new RegExp(
    "^" + path.replace(/\//g, "\\/").replace(/:\w+/g, "([^\\/]+)") + "$",
  );

const getParams = (match) => {
  const values = match.result.slice(1);
  const keys = Array.from(match.route.path.matchAll(/:(\w+)/g)).map(
    (r) => r[1],
  );
  return Object.fromEntries(keys.map((k, i) => [k, values[i]]));
};

function renderHTML(container, html) {
  container.replaceChildren();
  const template = document.createElement("template");
  template.innerHTML = html.trim();
  container.appendChild(template.content.cloneNode(true));
}

const allowedRoots = ["app", "menu"];
const observer = new MutationObserver((mutations) => {
  for (const m of mutations) {
    if (m.target.id && !allowedRoots.includes(m.target.id)) {
      console.warn("⚠️ Possível alteração externa no DOM:", m);
    }
  }
});

observer.observe(document.body, { childList: true, subtree: true });

const navigateTo = (url) => {
  history.pushState(null, null, url);
  router();
};

function showLoading(delay = 200) {
  loadingTimer = setTimeout(() => {
    document.body.style.overflow = "hidden";
    document.getElementById("global-loading")?.classList.remove("hidden");
  }, delay);
}

function hideLoading() {
  clearTimeout(loadingTimer);
  document.body.style.overflow = "";
  document.getElementById("global-loading")?.classList.add("hidden");
}

const router = async () => {
  showLoading();

  try {
    if (location.pathname === "/") {
      history.replaceState(null, null, "/login");
    }

    const routes = [
      { path: "/login", view: Login },
      { path: "/register", view: Register },
      { path: "/forgot-password", view: ForgotPassword },
      { path: "/reset-password", view: ResetPassword },

      { path: "/2fa/setup/totp", view: TwoFactorSetupTotp },
      { path: "/2fa/totp", view: TwoFactorTotp },
      { path: "/2fa/setup/passkey", view: TwoFactorSetupPasskey },
      { path: "/2fa/passkey", view: TwoFactorPasskey },
      { path: "/2fa/recovery", view: TwoFactorRecovery },

      { path: "/404", view: Erro404 },
      { path: "/500", view: Erro500 },

      { path: "/testAlerts", view: TestAlerts },
    ];

    const potentialMatches = routes.map((route) => ({
      route,
      result: location.pathname.match(pathToRegex(route.path)),
    }));

    let match = potentialMatches.find((m) => m.result !== null);

    if (!match) {
      match = {
        route: routes.find((r) => r.path === "/404"),
        result: [location.pathname],
      };
    }

    const view = new match.route.view(getParams(match));

    if (typeof view.init === "function") {
      await view.init(); // ⏳ se demorar, loading aparece
    }

    renderHTML(document.querySelector("#menu"), await view.getMenu());
    renderHTML(document.querySelector("#app"), await view.getHtml());

    if (typeof view.afterRender === "function") {
      view.afterRender();
    }
  } finally {
    hideLoading();
  }
};

window.addEventListener("popstate", router);

document.addEventListener("DOMContentLoaded", () => {
  document.body.addEventListener("click", (e) => {
    const link = e.target.closest("[data-link]");
    if (!link) return;

    e.preventDefault();
    navigateTo(link.href);
  });

  router();
});
