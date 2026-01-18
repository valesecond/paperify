import AbstractView from "../AbstractView.js";

export default class extends AbstractView {
  constructor(params) {
    super(params);
    this.setTitle("Paperify • Recuperação 2FA");

    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleInput = this.handleInput.bind(this);
    this.handleBack = this.handleBack.bind(this);
  }

  // ✅ NOME DA TELA
  getName() {
    return "Verificação 2FA (Código de recuperação)";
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
                Acesso de emergência,<br>
                com segurança.
              </h2>

              <p class="fs-6 opacity-75 mb-4">
                Use um <b>código de recuperação</b> para entrar caso você não
                consiga confirmar com Passkey ou aplicativo autenticador.
              </p>

              <a href="/login" data-link class="btn btn-outline-light btn-lg fw-semibold px-4">
                Cancelar login
              </a>
            </div>

            <div class="mt-5 text-center">
              <img
                src="/images/favicon.png"
                alt="Paperify"
                class="img-fluid"
                style="max-height:120px"
              >
            </div>
          </div>

          <div class="login-side-right p-5">
            <div class="text-center">
              <img src="/images/logo.png" alt="Paperify" style="max-height:180px;">
            </div>

            <div class="text-center mt-2 mb-4">
              <h4 class="fw-bold mb-2">Código de recuperação</h4>
              <p class="text-muted mb-0">
                Digite um <span class="fw-semibold text-success">código único</span> para continuar.
              </p>
            </div>

            <div class="alert alert-success d-flex align-items-start gap-2" role="alert">
              <i class="bi bi-shield-exclamation fs-5"></i>
              <div class="small">
                Cada código de recuperação pode ser usado <b>apenas uma vez</b>.
                Depois de entrar, recomendamos gerar novos códigos.
              </div>
            </div>

            <form id="recoveryForm" novalidate>

              <div class="mb-3 input-group input-group-lg">
                <span class="input-group-text">
                  <i class="bi bi-key"></i>
                </span>

                <input
                  type="text"
                  class="form-control"
                  id="recoveryCode"
                  placeholder="Ex.: AB12-CD34-EF56"
                  autocomplete="one-time-code"
                  required
                >

                <div class="invalid-feedback">
                  Informe um código de recuperação válido.
                </div>
              </div>

              <button type="submit" class="btn btn-success btn-lg w-100" id="verifyBtn">
                <span class="btn-text">
                  <i class="bi bi-check2-circle me-2"></i> Verificar e entrar
                </span>
                <span class="spinner-border spinner-border-sm d-none"></span>
              </button>

              <div id="recoveryError" class="text-center text-danger fw-bold mt-3"></div>

              <div class="mt-4 pt-2">
                <div class="border-top pt-3 text-center small text-muted">
                  Dica: códigos costumam ter letras e números (ex.: <b>AB12-CD34-EF56</b>).
                </div>
              </div>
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
        @keyframes shake {
          0% { transform: translateX(0) }
          25% { transform: translateX(-6px) }
          50% { transform: translateX(6px) }
          75% { transform: translateX(-4px) }
          100% { transform: translateX(0) }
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
    this.form = document.getElementById("recoveryForm");
    this.input = document.getElementById("recoveryCode");
    this.btn = document.getElementById("verifyBtn");
    this.errorBox = document.getElementById("recoveryError");
    this.backBtn = document.getElementById("backBtn");

    this.form.addEventListener("submit", this.handleSubmit);
    this.input.addEventListener("input", this.handleInput);
    this.backBtn.addEventListener("click", this.handleBack);

    this.input.focus();
  }

  handleInput(e) {
    // deixa mais amigável: remove espaços e normaliza
    const raw = (e.target.value || "").toUpperCase();

    // mantém letras/números e hífen/underscore (se você usar esse formato)
    const cleaned = raw.replace(/[^A-Z0-9-_]/g, "");

    e.target.value = cleaned;

    this.input.classList.remove("is-invalid");
    this.errorBox.textContent = "";
  }

  isValidRecovery(code) {
    const v = (code || "").trim();
    if (!v) return false;

    // Aceita formatos comuns:
    // AB12-CD34-EF56 (com hífen) OU AB12CD34EF56 (sem hífen)
    const noDash = v.replace(/-/g, "");
    if (!/^[A-Z0-9]{8,32}$/.test(noDash)) return false;

    return true;
  }

  setLoading(isLoading) {
    this.btn.disabled = isLoading;
    this.backBtn.disabled = isLoading;
    this.input.disabled = isLoading;

    const text = this.btn.querySelector(".btn-text");
    const spinner = this.btn.querySelector(".spinner-border");

    if (isLoading) {
      text.classList.add("d-none");
      spinner.classList.remove("d-none");
    } else {
      text.classList.remove("d-none");
      spinner.classList.add("d-none");
    }
  }

  showError(message) {
    this.errorBox.textContent = message;
    this.errorBox.classList.remove("d-none");

    const rightSide = this.form.closest(".login-side-right");
    rightSide.classList.add("shake");
    setTimeout(() => rightSide.classList.remove("shake"), 300);
  }

  async handleSubmit(e) {
    e.preventDefault();
    if (this.btn.disabled) return;

    const code = (this.input.value || "").trim().toUpperCase();

    if (!this.isValidRecovery(code)) {
      this.input.classList.add("is-invalid");
      return;
    }

    this.setLoading(true);

    try {
      // ✅ endpoint típico
      const response = await fetchData("/auth/2fa/recovery/verify", "POST", {
        code,
      });

      // se o backend retornar sessão/user:
      if (response) localStorage.setItem("user", JSON.stringify(response));

      history.pushState(null, null, "/");
      window.dispatchEvent(new PopStateEvent("popstate"));
    } catch (err) {
      console.error(err);
      const msg =
        err?.message ||
        "Código inválido ou já utilizado. Tente outro código de recuperação.";
      this.showError(msg);
      this.input.classList.add("is-invalid");
      this.input.select();
    } finally {
      this.setLoading(false);
    }
  }

  handleBack() {
    // volta para a tela principal do 2FA (se você tiver)
    // se não tiver, volta pro login
    const fallback = "/login";
    const backTo = "/auth/2fa"; // ajuste se existir
    history.pushState(null, null, backTo || fallback);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }

  destroy() {
    this.form?.removeEventListener("submit", this.handleSubmit);
    this.input?.removeEventListener("input", this.handleInput);
    this.backBtn?.removeEventListener("click", this.handleBack);
  }
}
