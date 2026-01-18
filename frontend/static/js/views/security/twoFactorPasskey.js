import AbstractView from "../AbstractView.js";

export default class extends AbstractView {
  constructor(params) {
    super(params);
    this.setTitle("Paperify • Ativar Passkey");

    this.handleCreate = this.handleCreate.bind(this);
    this.handleSkip = this.handleSkip.bind(this);
  }

  // ✅ NOME DA TELA
  getName() {
    return "Configurar 2FA (Passkey) • Criar Passkey";
  }

  async getMenu() {
    return ``;
  }

  async getHtml() {
    return `
      <div class="login-page d-flex justify-content-center align-items-center w-100">
        <div class="login-card glass fade-slide shadow-lg">

          <div class="login-side-left d-none d-lg-flex flex-column justify-content-center align-items-center text-center text-white p-5">
            <div>
              <h2 class="fw-bold mb-3 lh-sm">
                Passkey no seu dispositivo,<br>
                mais rápido e seguro.
              </h2>

              <p class="fs-6 opacity-75 mb-4">
                Crie uma Passkey para entrar com biometria ou PIN
                (Face ID/Touch ID/Windows Hello) sem depender de senha.
              </p>

              <a
                href="/settings/security"
                class="btn btn-outline-light btn-lg fw-semibold px-4"
              >
                Voltar à segurança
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

          <div class="login-side-right p-4 p-md-5">
            <div class="text-center">
              <img src="/images/logo.png" alt="Paperify" class="paperify-logo">
            </div>

            <div class="text-center mt-2 mb-3">
              <h4 class="fw-bold mb-1">Criar Passkey</h4>
              <p class="text-muted mb-0 small">
                Em segundos você ativa biometria/PIN para confirmar sua identidade.
              </p>
            </div>

            <div class="card-soft rounded-4 p-3 mb-3">
              <div class="d-flex gap-3 align-items-start">
                <div class="icon-badge">
                  <i class="bi bi-fingerprint"></i>
                </div>
                <div class="small">
                  Ao clicar em <b>Criar Passkey</b>, seu dispositivo vai pedir biometria ou PIN.
                  A Passkey fica salva no seu gerenciador (iCloud, Google Password Manager, Windows Hello etc.).
                </div>
              </div>
            </div>

            <div class="row g-2 mb-3">
              <div class="col-12 col-md-6">
                <div class="mini-tile rounded-4 p-3 h-100">
                  <div class="d-flex align-items-center gap-2 fw-semibold">
                    <i class="bi bi-shield-check"></i> Mais seguro
                  </div>
                  <div class="small text-muted mt-1">
                    Reduz risco de phishing e senha vazada.
                  </div>
                </div>
              </div>
              <div class="col-12 col-md-6">
                <div class="mini-tile rounded-4 p-3 h-100">
                  <div class="d-flex align-items-center gap-2 fw-semibold">
                    <i class="bi bi-lightning-charge"></i> Mais rápido
                  </div>
                  <div class="small text-muted mt-1">
                    Um toque e pronto. Sem digitar senha.
                  </div>
                </div>
              </div>
            </div>

            <div class="d-grid gap-2">
              <button type="button" class="btn btn-success btn-lg w-100" id="createPasskeyBtn">
                <span class="btn-text">
                  <i class="bi bi-fingerprint me-2"></i> Criar Passkey
                </span>
                <span class="spinner-border spinner-border-sm d-none"></span>
              </button>

              <button type="button" class="btn btn-outline-success btn-lg w-100" id="skipBtn">
                <i class="bi bi-arrow-left-circle me-2"></i> Agora não
              </button>
            </div>

            <div id="setupError" class="text-center text-danger fw-bold mt-3"></div>

            <div class="mt-4 pt-2">
              <div class="border-top pt-3 text-center small text-muted">
                Dica: se estiver em um computador público, prefira criar Passkey no seu celular.
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>
        .login-page {
          min-height: 100svh;
          padding: 24px 12px;
          display: flex;
          justify-content: center;
          align-items: center;

          background:
            linear-gradient(rgba(255,255,255,.68), rgba(255,255,255,.68)),
            url("/images/background.png") center/cover no-repeat;
        }

        .login-card {
          display: flex;
          width: 100%;
          max-width: 1000px;
          max-height: calc(100svh - 48px);
          border-radius: 1.75rem;
          overflow: hidden;
        }

        .glass {
          background: rgba(255,255,255,.92);
          backdrop-filter: blur(18px);
        }

        .fade-slide { animation: fadeSlide .7s ease forwards; }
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

        .login-side-right {
          width: 60%;
          background: #FFF;
          overflow: auto;
          -webkit-overflow-scrolling: touch;
          scroll-behavior: smooth;
          scroll-padding: 24px;

          /* scroll moderno */
          scrollbar-width: thin;
          scrollbar-color: rgba(27,94,32,0.55) rgba(0,0,0,0.04);
        }
        .login-side-right::-webkit-scrollbar { width: 10px; }
        .login-side-right::-webkit-scrollbar-track {
          background: rgba(0,0,0,0.04);
          border-left: 1px solid rgba(0,0,0,0.06);
        }
        .login-side-right::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, rgba(27,94,32,0.55), rgba(67,160,71,0.55));
          border-radius: 999px;
          border: 2px solid rgba(255,255,255,0.9);
        }
        .login-side-right::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, rgba(27,94,32,0.7), rgba(67,160,71,0.7));
        }

        .paperify-logo {
          max-height: 170px;
          width: auto;
        }

        .card-soft {
          border: 1px solid rgba(0,0,0,0.08);
          background: rgba(67, 160, 71, 0.03);
        }

        .mini-tile {
          border: 1px solid rgba(0,0,0,0.08);
          background: rgba(255,255,255,0.75);
        }

        .icon-badge {
          width: 40px;
          height: 40px;
          border-radius: 14px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: rgba(67,160,71,0.12);
          color: #1b5e20;
          flex: 0 0 40px;
          font-size: 1.2rem;
        }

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

        @media (max-height: 720px) {
          .paperify-logo { max-height: 140px; }
          .login-page { padding: 16px 10px; }
          .login-card { max-height: calc(100svh - 32px); }
        }

        @media (prefers-reduced-motion: reduce) {
          .login-side-right { scroll-behavior: auto; }
          .fade-slide { animation: none; }
        }
      </style>
    `;
  }

  afterRender() {
    this.createBtn = document.getElementById("createPasskeyBtn");
    this.skipBtn = document.getElementById("skipBtn");
    this.errorBox = document.getElementById("setupError");

    this.createBtn.addEventListener("click", this.handleCreate);
    this.skipBtn.addEventListener("click", this.handleSkip);

    new bootstrap.Tooltip(this.createBtn);
  }

  setLoading(isLoading) {
    this.createBtn.disabled = isLoading;
    this.skipBtn.disabled = isLoading;

    const text = this.createBtn.querySelector(".btn-text");
    const spinner = this.createBtn.querySelector(".spinner-border");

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

    const rightSide = this.createBtn.closest(".login-side-right");
    rightSide.classList.add("shake");
    setTimeout(() => rightSide.classList.remove("shake"), 300);
  }

  async handleCreate() {
    if (this.createBtn.disabled) return;

    this.errorBox.textContent = "";
    this.setLoading(true);

    try {
      /**
       * ✅ SETUP DE PASSKEY (WebAuthn - Registration)
       * 1) GET /auth/passkey/register/options  -> publicKeyCredentialCreationOptions
       * 2) navigator.credentials.create({ publicKey })
       * 3) POST /auth/passkey/register/verify  -> valida e salva credential
       */

      // 1) pede "creation options" ao backend
      const publicKey = await fetchData(
        "/auth/passkey/register/options",
        "GET",
      );

      // 2) aqui entra o WebAuthn real (depois)
      // const cred = await navigator.credentials.create({ publicKey });
      // const payload = transformAttestation(cred);

      // 3) valida no backend (placeholder enquanto não implementa webauthn)
      await fetchData("/auth/passkey/register/verify", "POST", { publicKey });

      // volta pra segurança
      history.pushState(null, null, "/settings/security");
      window.dispatchEvent(new PopStateEvent("popstate"));
    } catch (err) {
      console.error(err);
      const msg =
        err && err.message
          ? err.message
          : "Não foi possível criar a Passkey. Tente novamente.";
      this.showError(msg);
    } finally {
      this.setLoading(false);
    }
  }

  handleSkip() {
    history.pushState(null, null, "/settings/security");
    window.dispatchEvent(new PopStateEvent("popstate"));
  }

  destroy() {
    this.createBtn?.removeEventListener("click", this.handleCreate);
    this.skipBtn?.removeEventListener("click", this.handleSkip);
  }
}
