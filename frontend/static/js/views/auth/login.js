import AbstractView from "../AbstractView.js";

export default class extends AbstractView {
  constructor(params) {
    super(params);
    this.setTitle("Paperify");

    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleInput = this.handleInput.bind(this);
    this.handleBlur = this.handleBlur.bind(this);
    this.togglePassword = this.togglePassword.bind(this);
    this.detectCapsLock = this.detectCapsLock.bind(this);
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
                Documentos inteligentes,<br>
                sem esforço.
              </h2>

              <p class="fs-6 opacity-75 mb-4">
                Automatize a criação, organização e gestão de documentos
                com segurança e rapidez.
              </p>

              <a
                href="/register"
                class="btn btn-light btn-lg fw-semibold px-4"
              >
                Criar conta gratuita
              </a>
            </div>

            <div class="mt-5 text-center">
              <img
                src="/images/favicon.png"
                alt="Paperify Dashboard"
                class="img-fluid"
                style="max-height:120px"
              >
            </div>

          </div>

          <div class="login-side-right p-5">
            <div class="text-center">
              <img src="/images/logo.png" alt="Paperify" style="max-height:180px;">
            </div>

            <form id="loginForm" novalidate>

              <div class="mb-3 input-group input-group-lg">
                <span class="input-group-text">
                  <i class="bi bi-envelope-fill"></i>
                </span>
                <input
                  type="email"
                  class="form-control"
                  id="login_person_id"
                  placeholder="Email"
                  autocomplete="email"
                  required
                >
                <div class="invalid-feedback">
                  Informe um email válido.
                </div>
              </div>

              <div class="mb-4 input-group input-group-lg">
                <span class="input-group-text">
                  <i class="bi bi-lock-fill"></i>
                </span>

                <input
                  type="password"
                  class="form-control"
                  id="login_password"
                  placeholder="Senha"
                  autocomplete="current-password"
                  minlength="6"
                  required
                >

                <button
                  type="button"
                  class="btn btn-success toggle-password"
                  tabindex="-1"
                >
                  <i class="bi bi-eye-fill"></i>
                </button>

                <div class="invalid-feedback">
                  A senha deve ter no mínimo 6 caracteres.
                </div>
              </div>

              <div
                id="capsWarning"
                class="text-warning small mb-3 d-none"
              >
                <i class="bi bi-exclamation-triangle-fill me-1"></i>
                Caps Lock está ativado
              </div>

              <button type="submit" class="btn btn-success btn-lg w-100" id="loginBtn">
                <span class="btn-text">
                  <i class="bi bi-box-arrow-in-right me-2"></i> Entrar
                </span>
                <span class="spinner-border spinner-border-sm d-none"></span>
              </button>

              <div class="text-center mt-3">
                <a href="/user/forgot" class="text-decoration-none text-success small">
                  Esqueci minha senha
                </a>
              </div>

              <div id="loginError" class="text-center text-danger fw-bold mt-3"></div>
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
            radial-gradient(
              circle at top left,
              rgba(255,255,255,0.15),
              transparent 60%
            ),
            linear-gradient(160deg, #1b5e20, #43a047);
        }

        .login-side-left h2 {
          font-size: 2.1rem;
        }

        .login-side-left img {
          user-select: none;
          pointer-events: none;
        }


        .login-side-right { 
          width: 60%; 
          background: #FFF;
        }

        .toggle-password {
          border-left: none;
        }

        @media (max-width: 992px) {
          .login-card { flex-direction: column; max-width: 420px; }
          .login-side-left { display: none; }
          .login-side-right { width: 100%; }
        }
      </style>
    `;
  }

  afterRender() {
    this.form = document.getElementById("loginForm");
    this.btn = document.getElementById("loginBtn");
    this.emailInput = document.getElementById("login_person_id");
    this.passwordInput = document.getElementById("login_password");
    this.errorBox = document.getElementById("loginError");
    this.toggleBtn = document.querySelector(".toggle-password");
    this.capsWarning = document.getElementById("capsWarning");

    this.form.addEventListener("submit", this.handleSubmit);

    this.emailInput.addEventListener("input", this.handleInput);
    this.passwordInput.addEventListener("input", this.handleInput);

    this.emailInput.addEventListener("blur", this.handleBlur);
    this.passwordInput.addEventListener("blur", this.handleBlur);

    this.passwordInput.addEventListener("keyup", this.detectCapsLock);
    this.toggleBtn.addEventListener("click", this.togglePassword);

    new bootstrap.Tooltip(this.toggleBtn);
  }

  handleInput(e) {
    const input = e.target;
    input.classList.remove("is-invalid", "is-valid");
    this.errorBox.textContent = "";
  }

  handleBlur(e) {
    if (e.target === this.emailInput) this.validateEmailField();
    if (e.target === this.passwordInput) this.validatePasswordField();
  }

  detectCapsLock(e) {
    this.capsWarning.classList.toggle(
      "d-none",
      !e.getModifierState("CapsLock"),
    );
  }

  togglePassword() {
    const show = this.passwordInput.type === "password";
    this.passwordInput.type = show ? "text" : "password";

    this.toggleBtn.classList.toggle("active", show);
    this.toggleBtn.innerHTML = `
      <i class="bi bi-eye${show ? "-slash" : ""}"></i>
    `;
  }

  validateEmail(value) {
    const email = value.trim().toLowerCase();
    const disposable = ["mailinator", "yopmail", "tempmail", "10minutemail"];

    if (!email) return "Email obrigatório.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return "Formato de email inválido.";
    }
    if (disposable.some((d) => email.includes(d))) {
      return "Emails temporários não são permitidos.";
    }
    return null;
  }

  validatePassword(value) {
    if (!value) return "Senha obrigatória.";
    if (/\s/.test(value)) return "A senha não pode conter espaços.";
    if (value.length < 8) return "Mínimo de 8 caracteres.";
    if (!/[A-Za-z]/.test(value)) return "Use ao menos uma letra.";
    if (!/\d/.test(value)) return "Use ao menos um número.";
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

  validatePasswordField() {
    const error = this.validatePassword(this.passwordInput.value);
    if (error) {
      this.passwordInput.classList.add("is-invalid");
      this.passwordInput.nextElementSibling.nextElementSibling.textContent =
        error;
      return false;
    }
    this.passwordInput.classList.add("is-valid");
    return true;
  }

  validateForm() {
    const emailValid = this.validateEmailField();
    const passValid = this.validatePasswordField();

    if (!emailValid || !passValid) {
      this.form.classList.add("shake");
      setTimeout(() => this.form.classList.remove("shake"), 300);
    }

    return emailValid && passValid;
  }

  showError(message) {
    this.errorBox.textContent = message;
    this.errorBox.classList.remove("d-none");

    this.form.classList.add("shake");
    setTimeout(() => this.form.classList.remove("shake"), 300);
  }

  detectCapsLock(e) {
    if (!this.capsWarning) return;

    this.capsWarning.classList.toggle(
      "d-none",
      !e.getModifierState("CapsLock"),
    );
  }

  async handleSubmit(e) {
    e.preventDefault();
    if (this.btn.disabled) return;
    if (!this.validateForm()) return;

    this.btn.disabled = true;
    this.btn.querySelector(".btn-text").classList.add("d-none");
    this.btn.querySelector(".spinner-border").classList.remove("d-none");

    const payload = {
      email: this.emailInput.value.trim().toLowerCase(),
      password: this.passwordInput.value,
    };

    try {
      const response = await fetchData("/auth/login", "POST", payload);

      localStorage.setItem("user", JSON.stringify(response));

      history.pushState(null, null, "/");
      window.dispatchEvent(new PopStateEvent("popstate"));
    } catch (err) {
      console.error(err);

      this.showError("Email ou senha inválidos");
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
