import AbstractView from "../AbstractView.js";

export default class TwoFactorTotp extends AbstractView {
  constructor(params) {
    super(params);
    this.setTitle("Paperify • Verificação 2FA");

    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleInput = this.handleInput.bind(this);
    this.handleBackup = this.handleBackup.bind(this);
  }

  getName() {
    return "Verificação 2FA (Código do autenticador)";
  }

  async getMenu() {
    return ``;
  }

  async getHtml() {
    return `
      <div class="login-page d-flex justify-content-center align-items-center vh-100 w-100">
        <div class="login-card glass fade-slide shadow-lg">

          <!-- LADO ESQUERDO -->
          <div class="login-side-left d-none d-lg-flex flex-column justify-content-center align-items-center text-center text-white p-5">
            <div>
              <h2 class="fw-bold mb-3 lh-sm">
                Verificação adicional,<br>
                necessária.
              </h2>

              <p class="fs-6 opacity-75 mb-4">
                Para continuar, informe o código gerado pelo seu
                aplicativo autenticador.
              </p>

              <a href="/login" data-link class="btn btn-outline-light btn-lg fw-semibold px-4">
                Cancelar login
              </a>
            </div>

            <div class="mt-5 text-center">
              <img src="/images/favicon.png" alt="Paperify" class="img-fluid" style="max-height:120px">
            </div>
          </div>

          <!-- LADO DIREITO -->
          <div class="login-side-right p-5">
            <div class="text-center">
              <img src="/images/logo.png" alt="Paperify" style="max-height:180px;">
            </div>

            <div class="text-center mt-2 mb-4">
              <h4 class="fw-bold mb-2">Autenticação em duas etapas</h4>
              <p class="text-muted mb-0">
                Digite o <span class="fw-semibold text-success">código de 6 dígitos</span>
                do seu app autenticador.
              </p>
            </div>

            <div class="alert alert-success d-flex align-items-start gap-2" role="alert">
              <i class="bi bi-shield-lock-fill fs-5"></i>
              <div class="small">
                Abra o Google Authenticator, Authy ou app similar e
                informe o código atual.
              </div>
            </div>

            <form id="totpForm" novalidate>
              <div class="mb-3 input-group input-group-lg">
                <span class="input-group-text">
                  <i class="bi bi-shield-lock"></i>
                </span>

                <input
                  type="text"
                  class="form-control text-center"
                  id="totpCode"
                  placeholder="000000"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  maxlength="6"
                  autocomplete="one-time-code"
                  required
                >

                <div class="invalid-feedback">
                  Informe um código válido de 6 dígitos.
                </div>
              </div>

              <button type="submit" class="btn btn-success btn-lg w-100" id="verifyBtn">
                <span class="btn-text">
                  <i class="bi bi-check2-circle me-2"></i> Verificar
                </span>
                <span class="spinner-border spinner-border-sm d-none"></span>
              </button>

              <div class="d-flex justify-content-center mt-3">
                <button type="button" class="btn btn-link text-success small p-0" id="backupBtn">
                  Usar código de recuperação
                </button>
              </div>

              <div id="totpError" class="text-center text-danger fw-bold mt-3"></div>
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

        .login-side-right {
          width: 60%;
          background: #FFF;
        }

        #totpCode {
          letter-spacing: .35em;
          font-weight: 800;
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
    this.form = document.getElementById("totpForm");
    this.codeInput = document.getElementById("totpCode");
    this.verifyBtn = document.getElementById("verifyBtn");
    this.backupBtn = document.getElementById("backupBtn");
    this.errorBox = document.getElementById("totpError");

    this.form.addEventListener("submit", this.handleSubmit);
    this.codeInput.addEventListener("input", this.handleInput);
    this.backupBtn.addEventListener("click", this.handleBackup);

    this.codeInput.focus();
  }

  handleInput(e) {
    e.target.value = e.target.value.replace(/\D/g, "").slice(0, 6);
    this.codeInput.classList.remove("is-invalid");
    this.errorBox.textContent = "";
  }

  async handleSubmit(e) {
    e.preventDefault();
    if (this.verifyBtn.disabled) return;

    if (!/^\d{6}$/.test(this.codeInput.value)) {
      this.codeInput.classList.add("is-invalid");
      return;
    }

    this.verifyBtn.disabled = true;
    this.verifyBtn.querySelector(".btn-text").classList.add("d-none");
    this.verifyBtn.querySelector(".spinner-border").classList.remove("d-none");

    try {
      await fetchData("/auth/2fa/totp/verify", "POST", {
        code: this.codeInput.value,
      });

      history.pushState(null, null, "/");
      window.dispatchEvent(new PopStateEvent("popstate"));
    } catch (err) {
      console.error(err);
      this.errorBox.textContent =
        err?.message || "Código inválido ou expirado.";
      this.codeInput.classList.add("is-invalid");
    } finally {
      this.verifyBtn.disabled = false;
      this.verifyBtn.querySelector(".btn-text").classList.remove("d-none");
      this.verifyBtn.querySelector(".spinner-border").classList.add("d-none");
    }
  }

  handleBackup() {
    history.pushState(null, null, "/auth/2fa/recovery");
    window.dispatchEvent(new PopStateEvent("popstate"));
  }

  destroy() {
    this.form?.removeEventListener("submit", this.handleSubmit);
    this.codeInput?.removeEventListener("input", this.handleInput);
    this.backupBtn?.removeEventListener("click", this.handleBackup);
  }
}
