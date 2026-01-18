import AbstractView from "../AbstractView.js";

export default class extends AbstractView {
  constructor(params) {
    super(params);
    this.setTitle("Redefinir senha - Paperify");

    // Bind apenas dos métodos que existem
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleInput = this.handleInput.bind(this);
    this.togglePassword = this.togglePassword.bind(this);
  }

  async getMenu() {
    return ``;
  }

  async getHtml() {
    return `
      <div class="login-page d-flex justify-content-center align-items-center vh-100 w-100">
        <div class="login-card glass fade-slide shadow-lg">

          <div class="login-side-left d-none d-lg-flex flex-column justify-content-center align-items-center text-center text-white p-5">
            <div>
              <h2 class="fw-bold mb-3 lh-sm">
                Redefinição de senha<br>
                segura e rápida.
              </h2>
              <p class="fs-6 opacity-75 mb-4">
                Digite sua nova senha abaixo e confirme para atualizar sua conta.
              </p>

              <a href="/login" class="btn btn-light btn-lg fw-semibold px-4">
                Voltar ao login
              </a>
            </div>

            <div class="mt-5 text-center">
              <img src="/images/favicon.png" alt="Paperify Dashboard" class="img-fluid" style="max-height:120px">
            </div>
          </div>

          <div class="login-side-right p-5">
            <div class="text-center">
              <img src="/images/logo.png" alt="Paperify" style="max-height:180px;">
            </div>

            <p class="fs-6 opacity-75 mb-4 text-center">
              Escolha uma senha forte e segura para proteger sua conta. Use pelo menos 8 caracteres, com letras e números.
            </p>

            <form id="resetForm" novalidate>

              <div class="mb-3 input-group input-group-lg">
                <span class="input-group-text">
                  <i class="bi bi-lock-fill"></i>
                </span>
                <input
                  type="password"
                  class="form-control"
                  id="new_password"
                  placeholder="Nova senha"
                  required
                  minlength="8"
                >
                <button type="button" class="btn btn-success toggle-password" tabindex="-1">
                  <i class="bi bi-eye-fill"></i>
                </button>
                <div class="invalid-feedback">A senha deve ter no mínimo 8 caracteres, letras e números.</div>
              </div>

              <div class="mb-4 input-group input-group-lg">
                <span class="input-group-text">
                  <i class="bi bi-lock-fill"></i>
                </span>
                <input
                  type="password"
                  class="form-control"
                  id="confirm_password"
                  placeholder="Confirmar senha"
                  required
                  minlength="8"
                >
                <button type="button" class="btn btn-success toggle-password confirm" tabindex="-1">
                  <i class="bi bi-eye-fill"></i>
                </button>
                <div class="invalid-feedback">As senhas não coincidem.</div>
              </div>

              <button type="submit" class="btn btn-success btn-lg w-100" id="resetBtn">
                <span class="btn-text">
                  <i class="bi bi-lock me-2"></i> Atualizar senha
                </span>
                <span class="spinner-border spinner-border-sm d-none"></span>
              </button>

              <div id="resetError" class="text-center text-danger fw-bold mt-3"></div>
            </form>
          </div>

        </div>
      </div>

      <style>
        .login-page { background: linear-gradient(rgba(255,255,255,.68), rgba(255,255,255,.68)), url('/images/background.png') center/cover no-repeat; }
        .login-card { display: flex; width: 100%; max-width: 1000px; min-height: 560px; border-radius: 1.75rem; overflow: hidden; }
        .glass { background: rgba(255,255,255,.92); backdrop-filter: blur(18px); }
        .fade-slide { animation: fadeSlide .7s ease forwards; }
        @keyframes fadeSlide { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .login-side-left { width: 40%; background: radial-gradient(circle at top left, rgba(255,255,255,0.15), transparent 60%), linear-gradient(160deg, #1b5e20, #43a047); }
        .login-side-left h2 { font-size: 2.1rem; }
        .login-side-left img { user-select: none; pointer-events: none; }
        .login-side-right { width: 60%; background: #FFF; }
        .toggle-password { border-left: none; }
        .shake { animation: shake .32s ease; }
        @keyframes shake { 0%{transform:translateX(0)}25%{transform:translateX(-6px)}50%{transform:translateX(6px)}75%{transform:translateX(-4px)}100%{transform:translateX(0)} }
        @media (max-width: 992px) { .login-card { flex-direction: column; max-width: 460px; } .login-side-left { display: none; } .login-side-right { width: 100%; } }
      </style>
    `;
  }

  afterRender() {
    this.form = document.getElementById("resetForm");
    this.btn = document.getElementById("resetBtn");
    this.newInput = document.getElementById("new_password");
    this.confirmInput = document.getElementById("confirm_password");
    this.errorBox = document.getElementById("resetError");

    this.toggleBtns = document.querySelectorAll(".toggle-password");

    this.form.addEventListener("submit", this.handleSubmit);
    this.newInput.addEventListener("input", this.handleInput);
    this.confirmInput.addEventListener("input", this.handleInput);

    this.toggleBtns.forEach((btn) =>
      btn.addEventListener("click", this.togglePassword),
    );
  }

  handleInput(e) {
    e.target.classList.remove("is-invalid", "is-valid");
    this.errorBox.textContent = "";
  }

  togglePassword(e) {
    const btn = e.currentTarget;
    const input = btn.classList.contains("confirm")
      ? this.confirmInput
      : this.newInput;
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    btn.innerHTML = `<i class="bi bi-eye${show ? "-slash" : ""}"></i>`;
  }

  validatePassword(value) {
    if (!value) return "Senha obrigatória.";
    if (/\s/.test(value)) return "A senha não pode conter espaços.";
    if (value.length < 8) return "Mínimo de 8 caracteres.";
    if (!/[A-Za-z]/.test(value)) return "Use ao menos uma letra.";
    if (!/\d/.test(value)) return "Use ao menos um número.";
    return null;
  }

  validateForm() {
    const passError = this.validatePassword(this.newInput.value);
    const matchError =
      this.newInput.value !== this.confirmInput.value
        ? "As senhas não coincidem."
        : null;

    if (passError) {
      this.newInput.classList.add("is-invalid");
      this.newInput.nextElementSibling.nextElementSibling.textContent =
        passError;
    } else {
      this.newInput.classList.add("is-valid");
    }

    if (matchError) {
      this.confirmInput.classList.add("is-invalid");
      this.confirmInput.nextElementSibling.nextElementSibling.textContent =
        matchError;
    } else {
      this.confirmInput.classList.add("is-valid");
    }

    if (passError || matchError) {
      this.form.classList.add("shake");
      setTimeout(() => this.form.classList.remove("shake"), 300);
    }

    return !passError && !matchError;
  }

  showError(message) {
    this.errorBox.textContent = message;
    this.errorBox.classList.remove("d-none");
    this.form.classList.add("shake");
    setTimeout(() => this.form.classList.remove("shake"), 300);
  }

  async handleSubmit(e) {
    e.preventDefault();
    if (this.btn.disabled) return;
    if (!this.validateForm()) return;

    this.btn.disabled = true;
    this.btn.querySelector(".btn-text").classList.add("d-none");
    this.btn.querySelector(".spinner-border").classList.remove("d-none");

    const payload = { password: this.newInput.value };

    try {
      await fetchData("/auth/reset-password", "POST", payload);
      this.errorBox.classList.remove("text-danger");
      this.errorBox.classList.add("text-success");
      this.errorBox.textContent =
        "Senha atualizada com sucesso! Você pode fazer login agora.";
      setTimeout(() => {
        history.pushState(null, null, "/login");
        window.dispatchEvent(new PopStateEvent("popstate"));
      }, 2000);
    } catch (err) {
      console.error(err);
      this.showError(
        err && err.message ? err.message : "Erro ao atualizar a senha.",
      );
    } finally {
      this.btn.disabled = false;
      this.btn.querySelector(".btn-text").classList.remove("d-none");
      this.btn.querySelector(".spinner-border").classList.add("d-none");
    }
  }

  destroy() {
    this.form?.removeEventListener("submit", this.handleSubmit);
    this.toggleBtns?.forEach((btn) =>
      btn.removeEventListener("click", this.togglePassword),
    );
  }
}
