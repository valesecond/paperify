import AbstractView from "../AbstractView.js";

export default class extends AbstractView {
  constructor(params) {
    super(params);
    this.setTitle("Paperify");

    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleInput = this.handleInput.bind(this);
    this.handleBlur = this.handleBlur.bind(this);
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
                Recuperação de senha<br>
                rápida e segura.
              </h2>
              <p class="fs-6 opacity-75 mb-4">
                Informe seu email e enviaremos instruções para redefinir sua senha.
              </p>

              <a href="/login" class="btn btn-light btn-lg fw-semibold px-4">
                Voltar ao login
              </a>
            </div>

            <div class="mt-5 text-center">
              <img src="/images/favicon.png" alt="Paperify Dashboard" class="img-fluid" style="max-height:120px">
            </div>
          </div>

          <div class="login-side-right px-5 ">
            <div class="text-center mt-5 mb-3">
              <img src="/images/logo.png" alt="Paperify" style="max-height:200px;">
            </div>

            <form id="forgotForm" novalidate>

              <div class="mb-3 input-group input-group-lg">
                <span class="input-group-text">
                  <i class="bi bi-envelope-fill"></i>
                </span>
                <input
                  type="email"
                  class="form-control"
                  id="forgot_email"
                  placeholder="Seu email"
                  autocomplete="email"
                  required
                >
                <div class="invalid-feedback">
                  Informe um email válido.
                </div>
              </div>

              <button type="submit" class="btn btn-success btn-lg w-100" id="forgotBtn">
                <span class="btn-text">
                  <i class="bi bi-envelope me-2"></i> Enviar instruções
                </span>
                <span class="spinner-border spinner-border-sm d-none"></span>
              </button>

              <div class="text-center mt-3">
                <a href="/login" class="text-decoration-none text-success small">
                  Voltar ao login
                </a>
              </div>

              <div id="forgotError" class="text-center text-danger fw-bold mt-3"></div>
            </form>
          </div>

        </div>
      </div>

      <style>
        .login-page {
          background:
            linear-gradient(rgba(255,255,255,.68), rgba(255,255,255,.68)),
            url("/images/background.png") center/cover no-repeat;
        }

        .login-card {
          display: flex;
          width: 100%;
          max-width: 1000px;
          min-height: 560px;
          border-radius: 1.75rem;
          overflow: hidden;
        }

        .glass {
          background: rgba(255,255,255,.92);
          backdrop-filter: blur(18px);
        }

        .fade-slide {
          animation: fadeSlide .7s ease forwards;
        }

        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .login-side-left {
          width: 40%;
          background:
            radial-gradient(circle at top left, rgba(255,255,255,0.15), transparent 60%),
            linear-gradient(160deg, #1b5e20, #43a047);
        }

        .login-side-left h2 { font-size: 2.1rem; }
        .login-side-left img { user-select: none; pointer-events: none; }

        .login-side-right { width: 60%; background: #FFF; }
        .shake { animation: shake .32s ease; }
        @keyframes shake { 0% { transform: translateX(0) } 25% { transform: translateX(-6px) } 50% { transform: translateX(6px) } 75% { transform: translateX(-4px) } 100% { transform: translateX(0) } }

        @media (max-width: 992px) {
          .login-card { flex-direction: column; max-width: 460px; }
          .login-side-left { display: none; }
          .login-side-right { width: 100%; }
        }

        @media (max-width: 420px) { .login-card { padding: 1rem; } }
      </style>
    `;
  }

  afterRender() {
    this.form = document.getElementById("forgotForm");
    this.btn = document.getElementById("forgotBtn");
    this.emailInput = document.getElementById("forgot_email");
    this.errorBox = document.getElementById("forgotError");

    this.form.addEventListener("submit", this.handleSubmit);
    this.emailInput.addEventListener("input", this.handleInput);
    this.emailInput.addEventListener("blur", this.handleBlur);
  }

  handleInput(e) {
    e.target.classList.remove("is-invalid", "is-valid");
    this.errorBox.textContent = "";
  }

  handleBlur(e) {
    this.validateEmailField();
  }

  validateEmail(value) {
    const email = (value || "").trim().toLowerCase();
    const disposable = ["mailinator", "yopmail", "tempmail", "10minutemail"];

    if (!email) return "Email obrigatório.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
      return "Formato de email inválido.";
    if (disposable.some((d) => email.includes(d)))
      return "Emails temporários não são permitidos.";
    return null;
  }

  validateEmailField() {
    const error = this.validateEmail(this.emailInput.value);
    if (error) {
      this.emailInput.classList.add("is-invalid");
      this.emailInput.nextElementSibling.textContent = error;
      return false;
    }
    this.emailInput.classList.add("is-valid");
    return true;
  }

  validateForm() {
    const emailValid = this.validateEmailField();
    if (!emailValid) {
      this.form.classList.add("shake");
      setTimeout(() => this.form.classList.remove("shake"), 300);
    }
    return emailValid;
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

    const payload = { email: this.emailInput.value.trim().toLowerCase() };

    try {
      await fetchData("/auth/forgot-password", "POST", payload);
      this.errorBox.classList.remove("text-danger");
      this.errorBox.classList.add("text-success");
      this.errorBox.textContent = "Instruções enviadas para seu email.";
    } catch (err) {
      console.error(err);
      this.showError(
        err && err.message ? err.message : "Erro ao enviar instruções.",
      );
    } finally {
      this.btn.disabled = false;
      this.btn.querySelector(".btn-text").classList.remove("d-none");
      this.btn.querySelector(".spinner-border").classList.add("d-none");
    }
  }

  destroy() {
    this.form?.removeEventListener("submit", this.handleSubmit);
  }
}
