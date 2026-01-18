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
                Junte-se ao Paperify<br>
                e facilite seu dia.
              </h2>

              <p class="fs-6 opacity-75 mb-4">
                Crie sua conta gratuita e comece a automatizar a criação,
                organização e gestão de documentos em minutos.
              </p>

              <a
                href="/login"
                class="btn btn-outline-light btn-lg fw-semibold px-4"
              >
                Já tenho conta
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

          <div class="login-side-right px-5 py-2">
            <div class="text-center mb-3">
              <img src="/images/logo.png" alt="Paperify" style="max-height:140px;">
            </div>

            <form id="registerForm" novalidate>

              <div class="mb-3 input-group input-group-lg">
                <span class="input-group-text">
                  <i class="bi bi-person-fill"></i>
                </span>
                <input
                  type="text"
                  class="form-control"
                  id="reg_name"
                  placeholder="Nome completo"
                  autocomplete="name"
                  required
                >
                <div class="invalid-feedback">
                  Informe seu nome.
                </div>
              </div>

              <div class="mb-3 input-group input-group-lg">
                <span class="input-group-text">
                  <i class="bi bi-envelope-fill"></i>
                </span>
                <input
                  type="email"
                  class="form-control"
                  id="reg_email"
                  placeholder="Email"
                  autocomplete="email"
                  required
                >
                <div class="invalid-feedback">
                  Informe um email válido.
                </div>
              </div>

              <div class="mb-3 input-group input-group-lg">
                <span class="input-group-text">
                  <i class="bi bi-lock-fill"></i>
                </span>

                <input
                  type="password"
                  class="form-control"
                  id="reg_password"
                  placeholder="Senha (mín. 8 caracteres)"
                  autocomplete="new-password"
                  minlength="8"
                  required
                >

                <button
                  type="button"
                  class="btn btn-success toggle-password"
                  data-target="#reg_password"
                  tabindex="-1"
                >
                  <i class="bi bi-eye-fill"></i>
                </button>

                <div class="invalid-feedback">
                  A senha deve ter no mínimo 8 caracteres, letras e números.
                </div>
              </div>

              <div class="mb-4 input-group input-group-lg">
                <span class="input-group-text">
                  <i class="bi bi-lock-fill"></i>
                </span>

                <input
                  type="password"
                  class="form-control"
                  id="reg_password_confirm"
                  placeholder="Confirmar senha"
                  autocomplete="new-password"
                  required
                >

                <button
                  type="button"
                  class="btn btn-success toggle-password confirm"
                  data-target="#reg_password_confirm"
                  tabindex="-1"
                >
                  <i class="bi bi-eye-fill"></i>
                </button>

                <div class="invalid-feedback">
                  As senhas devem coincidir.
                </div>
              </div>

              <div id="capsWarning" class="text-warning small mb-3 d-none">
                <i class="bi bi-exclamation-triangle-fill me-1"></i>
                Caps Lock está ativado
              </div>

              <div class="form-check mb-3">
                <input class="form-check-input" type="checkbox" value="" id="agreeTerms" required>
                <label class="form-check-label small" for="agreeTerms">
                  Eu li e concordo com os <a href="/terms" target="_blank">Termos de Uso</a>.
                </label>
                <div class="invalid-feedback">
                  Você precisa aceitar os termos para continuar.
                </div>
              </div>

              <button type="submit" class="btn btn-success btn-lg w-100" id="regBtn">
                <span class="btn-text">
                  <i class="bi bi-person-plus-fill me-2"></i> Criar conta
                </span>
                <span class="spinner-border spinner-border-sm d-none"></span>
              </button>

              <div class="text-center mt-3">
                <a href="/login" class="text-decoration-none text-success small">
                  Já tem conta? Entrar
                </a>
              </div>

              <div id="registerError" class="text-center text-danger fw-bold mt-3"></div>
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
          min-height: 600px;
          border-radius: 1.75rem;
          overflow: hidden;
        }

        .glass {
          background: rgba(255,255,255,.96);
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
              rgba(255,255,255,0.12),
              transparent 60%
            ),
            linear-gradient(160deg, #1b5e20, #43a047);
        }

        .login-side-left h2 { font-size: 2.1rem; }
        .login-side-left img { user-select: none; pointer-events: none; }

        .login-side-right { width: 60%; background: #FFF; }

        .toggle-password { border-left: none; }

        .shake { animation: shake .32s ease; }
        @keyframes shake { 0% { transform: translateX(0) } 25% { transform: translateX(-6px) } 50% { transform: translateX(6px) } 75% { transform: translateX(-4px) } 100% { transform: translateX(0) } }

        @media (max-width: 992px) {
          .login-card { flex-direction: column; max-width: 460px; min-height: 720px; }
          .login-side-left { display: none; }
          .login-side-right { width: 100%; }
        }

        @media (max-width: 420px) {
          .login-card { padding: 1rem; }
        }
      </style>
    `;
  }

  afterRender() {
    this.form = document.getElementById("registerForm");
    this.btn = document.getElementById("regBtn");
    this.nameInput = document.getElementById("reg_name");
    this.emailInput = document.getElementById("reg_email");
    this.passwordInput = document.getElementById("reg_password");
    this.confirmInput = document.getElementById("reg_password_confirm");
    this.agreeCheckbox = document.getElementById("agreeTerms");
    this.errorBox = document.getElementById("registerError");
    this.toggleBtns = Array.from(document.querySelectorAll(".toggle-password"));
    this.capsWarning = document.getElementById("capsWarning");

    this.form.addEventListener("submit", this.handleSubmit);

    [
      this.nameInput,
      this.emailInput,
      this.passwordInput,
      this.confirmInput,
    ].forEach((i) => {
      i.addEventListener("input", this.handleInput);
      i.addEventListener("blur", this.handleBlur);
      i.addEventListener("keyup", this.detectCapsLock);
    });

    this.toggleBtns.forEach((btn) => {
      btn.addEventListener("click", (e) =>
        this.togglePassword(e, btn.dataset.target),
      );
      new bootstrap.Tooltip(btn);
    });
  }

  handleInput(e) {
    const input = e.target;
    input.classList.remove("is-invalid", "is-valid");
    this.errorBox.textContent = "";
  }

  handleBlur(e) {
    if (e.target === this.nameInput) this.validateNameField();
    if (e.target === this.emailInput) this.validateEmailField();
    if (e.target === this.passwordInput) this.validatePasswordField();
    if (e.target === this.confirmInput) this.validateConfirmField();
  }

  detectCapsLock(e) {
    if (!this.capsWarning) return;
    this.capsWarning.classList.toggle(
      "d-none",
      !e.getModifierState("CapsLock"),
    );
  }

  togglePassword(e, selector) {
    const targetId = selector || e.currentTarget.dataset.target;
    const input = document.querySelector(targetId);
    if (!input) return;

    const show = input.type === "password";
    input.type = show ? "text" : "password";

    e.currentTarget.classList.toggle("active", show);
    e.currentTarget.innerHTML = `<i class="bi bi-eye${show ? "-slash" : ""}"></i>`;
  }

  validateName(value) {
    if (!value || !value.trim()) return "Nome obrigatório.";
    if (value.trim().length < 2) return "Nome muito curto.";
    return null;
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

  validatePassword(value) {
    if (!value) return "Senha obrigatória.";
    if (/\s/.test(value)) return "A senha não pode conter espaços.";
    if (value.length < 8) return "Mínimo de 8 caracteres.";
    if (!/[A-Za-z]/.test(value)) return "Use ao menos uma letra.";
    if (!/\d/.test(value)) return "Use ao menos um número.";
    return null;
  }

  validateNameField() {
    const error = this.validateName(this.nameInput.value);
    if (error) {
      this.nameInput.classList.add("is-invalid");
      this.nameInput.nextElementSibling.textContent = error;
      return false;
    }
    this.nameInput.classList.add("is-valid");
    return true;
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
      // the invalid-feedback sits after the input-group, so find the group's feedback
      const feedback = this.passwordInput
        .closest(".input-group")
        .querySelector(".invalid-feedback");
      if (feedback) feedback.textContent = error;
      return false;
    }
    this.passwordInput.classList.add("is-valid");
    return true;
  }

  validateConfirmField() {
    const value = this.confirmInput.value;
    if (!value) {
      this.confirmInput.classList.add("is-invalid");
      this.confirmInput
        .closest(".input-group")
        .querySelector(".invalid-feedback").textContent = "Confirme sua senha.";
      return false;
    }
    if (value !== this.passwordInput.value) {
      this.confirmInput.classList.add("is-invalid");
      this.confirmInput
        .closest(".input-group")
        .querySelector(".invalid-feedback").textContent =
        "As senhas não coincidem.";
      return false;
    }
    this.confirmInput.classList.add("is-valid");
    return true;
  }

  validateForm() {
    const nameValid = this.validateNameField();
    const emailValid = this.validateEmailField();
    const passValid = this.validatePasswordField();
    const confirmValid = this.validateConfirmField();
    const termsValid = this.agreeCheckbox.checked;

    if (!termsValid) {
      this.agreeCheckbox.classList.add("is-invalid");
    } else {
      this.agreeCheckbox.classList.remove("is-invalid");
    }

    if (
      !nameValid ||
      !emailValid ||
      !passValid ||
      !confirmValid ||
      !termsValid
    ) {
      this.form.classList.add("shake");
      setTimeout(() => this.form.classList.remove("shake"), 300);
    }

    return nameValid && emailValid && passValid && confirmValid && termsValid;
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

    const payload = {
      name: this.nameInput.value.trim(),
      email: this.emailInput.value.trim().toLowerCase(),
      password: this.passwordInput.value,
    };

    try {
      const response = await fetchData("/auth/register", "POST", payload);

      localStorage.setItem("user", JSON.stringify(response));

      history.pushState(null, null, "/");
      window.dispatchEvent(new PopStateEvent("popstate"));
    } catch (err) {
      console.error(err);
      const msg = err && err.message ? err.message : "Erro ao criar a conta.";
      this.showError(msg);
    } finally {
      this.btn.disabled = false;
      this.btn.querySelector(".btn-text").classList.remove("d-none");
      this.btn.querySelector(".spinner-border").classList.add("d-none");
    }
  }

  destroy() {
    this.form?.removeEventListener("submit", this.handleSubmit);
    this.toggleBtns?.forEach((btn) =>
      btn?.removeEventListener("click", this.togglePassword),
    );
  }
}
