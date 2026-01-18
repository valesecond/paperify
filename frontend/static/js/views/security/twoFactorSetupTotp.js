import AbstractView from "../AbstractView.js";

export default class extends AbstractView {
  constructor(params) {
    super(params);
    this.setTitle("Paperify");

    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleInput = this.handleInput.bind(this);
    this.handleBlur = this.handleBlur.bind(this);
    this.handleCopy = this.handleCopy.bind(this);
    this.handleRegenerate = this.handleRegenerate.bind(this);
  }

  // ✅ NOME DA TELA
  getName() {
    return "Configurar 2FA (TOTP) • Adicionar autenticador";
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
                Proteja sua conta,<br>
                em dois passos.
              </h2>

              <p class="fs-6 opacity-75 mb-4">
                Use um app autenticador (Google Authenticator, Authy, Microsoft Authenticator)
                para gerar códigos temporários de 6 dígitos.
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
              
            </div>

            <div class="text-center mt-2 mb-4">
              <h4 class="fw-bold mb-2">Adicionar autenticador</h4>
              <p class="text-muted mb-0">
                Escaneie o QR Code no seu app e confirme com o código de <span class="fw-semibold text-success">6 dígitos</span>.
              </p>
            </div>

            <div class="alert alert-success d-flex align-items-start gap-2" role="alert">
              <i class="bi bi-info-circle-fill fs-5"></i>
              <div class="small">
                <b>Você não precisa escanear pelo site.</b><br>
                Abra o app autenticador no celular e escaneie o QR Code abaixo.
              </div>
            </div>

            <div class="row g-3 align-items-stretch">
              <div class="col-12 col-md-5">
                <div class="qr-box border rounded-4 p-3 h-100 d-flex flex-column justify-content-center align-items-center text-center">
                  <div class="small text-muted mb-2">QR Code</div>

                  <img
                    id="totpQr"
                    src=""
                    alt="QR Code do autenticador"
                    class="img-fluid"
                    style="max-width: 220px;"
                  >

                  <div id="qrHint" class="small text-muted mt-2">
                    Carregando QR Code...
                  </div>
                </div>
              </div>

              <div class="col-12 col-md-7">
                <div class="border rounded-4 p-3 h-100">
                  <div class="d-flex justify-content-between align-items-center mb-2">
                    <div>
                      <div class="fw-semibold">Chave manual</div>
                      <div class="small text-muted">Use se não conseguir escanear o QR Code.</div>
                    </div>
                    <button type="button" class="btn btn-outline-success btn-sm" id="regenBtn" title="Gerar nova chave">
                      <i class="bi bi-arrow-repeat me-1"></i> Nova
                    </button>
                  </div>

                  <div class="input-group">
                    <input
                      type="text"
                      class="form-control"
                      id="totpSecret"
                      value=""
                      readonly
                    >
                    <button type="button" class="btn btn-success" id="copyBtn" title="Copiar chave">
                      <i class="bi bi-clipboard-fill"></i>
                    </button>
                  </div>

                  <div id="copyToast" class="small text-success mt-2 d-none">
                    <i class="bi bi-check-circle-fill me-1"></i> Chave copiada!
                  </div>

                  <div class="mt-3">
                    <div class="small text-muted">
                      No app autenticador, escolha <b>Adicionar conta</b> → <b>Escanear QR</b>
                      (ou <b>Inserir chave</b>) e selecione:
                    </div>

                    <ul class="small mb-0 mt-2">
                      <li>Tipo: <b>Time-based (TOTP)</b></li>
                      <li>Dígitos: <b>6</b></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <form id="totpSetupForm" class="mt-3" novalidate>
              <div class="mb-3 input-group input-group-lg">
                <span class="input-group-text">
                  <i class="bi bi-shield-check"></i>
                </span>

                <input
                  type="text"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  class="form-control text-center"
                  id="totpConfirmCode"
                  placeholder="Digite o código"
                  autocomplete="one-time-code"
                  maxlength="6"
                  required
                >

                <div class="invalid-feedback">
                  Informe um código válido de 6 dígitos.
                </div>
              </div>

              <button type="submit" class="btn btn-success btn-lg w-100" id="activateBtn">
                <span class="btn-text">
                  <i class="bi bi-lock-fill me-2"></i> Ativar 2FA
                </span>
                <span class="spinner-border spinner-border-sm d-none"></span>
              </button>

              <div id="setupError" class="text-center text-danger fw-bold mt-3"></div>

              <div class="mt-4 pt-2">
                <div class="border-top pt-3 text-center small text-muted">
                  Dica: se o código sempre falhar, ative “<b>Hora automática</b>” no celular.
                </div>
              </div>
            </form>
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
          width: 30%;
          background:
            radial-gradient(circle at top left, rgba(255,255,255,0.15), transparent 60%),
            linear-gradient(160deg, #1b5e20, #43a047);
        }

        .login-side-left h2 { font-size: 2.1rem; }
        .login-side-left img { user-select: none; pointer-events: none; }

        .login-side-right {
          width: 70%;
          background: #FFF;

          /* ✅ scroll suave + compatível */
          overflow: auto;
          -webkit-overflow-scrolling: touch;
          scroll-behavior: smooth;

          /* ✅ espaço visual no topo/baixo quando scrolla */
          scroll-padding: 24px;
        }

        /* ✅ Scrollbar moderno (Chrome/Edge/Safari) */
        .login-side-right::-webkit-scrollbar {
          width: 10px;
        }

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

        /* ✅ Firefox */
        .login-side-right {
          scrollbar-width: thin;
          scrollbar-color: rgba(27,94,32,0.55) rgba(0,0,0,0.04);
        }

        /* ✅ dá sensação “premium” quando tem scroll: degradê sutil no topo/baixo */
        .login-side-right {
          position: relative;
          background:
            linear-gradient(#fff, #fff) padding-box,
            linear-gradient(to bottom, rgba(0,0,0,0.08), transparent 14px) border-box;
        }

        /* ✅ evita overlay feio em iOS ao arrastar */
        .login-side-right {
          overscroll-behavior: contain;
        }

        .qr-box {
          background: rgba(67, 160, 71, 0.05);
        }

        #totpConfirmCode {
          letter-spacing: .35em;
          font-weight: 800;
        }

        .paperify-logo {
          max-height: 180px;
          width: auto;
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
          .login-card {
            flex-direction: column;
            max-width: 420px;
            max-height: calc(100svh - 48px);
          }

          .login-side-left { display: none; }
          .login-side-right { width: 100%; }
        }

        @media (max-height: 720px) {
          .paperify-logo { max-height: 140px; }
          .login-page { padding: 16px 10px; }
          .login-card { max-height: calc(100svh - 32px); }
        }

        /* ✅ acessibilidade: se usuário pedir reduzir animações */
        @media (prefers-reduced-motion: reduce) {
          .login-side-right { scroll-behavior: auto; }
          .fade-slide { animation: none; }
        }
      </style>
    `;
  }

  async afterRender() {
    this.form = document.getElementById("totpSetupForm");
    this.activateBtn = document.getElementById("activateBtn");
    this.codeInput = document.getElementById("totpConfirmCode");
    this.errorBox = document.getElementById("setupError");

    this.qrImg = document.getElementById("totpQr");
    this.qrHint = document.getElementById("qrHint");
    this.secretInput = document.getElementById("totpSecret");

    this.copyBtn = document.getElementById("copyBtn");
    this.copyToast = document.getElementById("copyToast");
    this.regenBtn = document.getElementById("regenBtn");

    this.form.addEventListener("submit", this.handleSubmit);
    this.codeInput.addEventListener("input", this.handleInput);
    this.codeInput.addEventListener("blur", this.handleBlur);

    this.copyBtn.addEventListener("click", this.handleCopy);
    this.regenBtn.addEventListener("click", this.handleRegenerate);

    new bootstrap.Tooltip(this.copyBtn);
    new bootstrap.Tooltip(this.regenBtn);

    await this.loadSetupData();
    this.codeInput.focus();
  }

  async loadSetupData() {
    try {
      const data = await fetchData("/auth/2fa/totp/setup", "GET");

      if (data?.qrImageUrl) {
        this.qrImg.src = data.qrImageUrl;
        this.qrHint.textContent = "Escaneie com o app autenticador";
      } else {
        this.qrHint.textContent = "QR Code indisponível. Use a chave manual.";
      }

      this.secretInput.value = data?.secret || "";
      if (!this.secretInput.value) {
        this.qrHint.textContent =
          "Não foi possível gerar a chave. Atualize a página.";
      }
    } catch (err) {
      console.error(err);
      this.qrHint.textContent = "Erro ao carregar QR Code. Tente novamente.";
      this.showError("Não foi possível iniciar a configuração do 2FA.");
    }
  }

  handleInput(e) {
    e.target.value = (e.target.value || "").replace(/\D/g, "").slice(0, 6);
    this.codeInput.classList.remove("is-invalid", "is-valid");
    this.errorBox.textContent = "";
  }

  handleBlur() {
    this.validateCodeField();
  }

  validateCode(value) {
    const v = (value || "").trim();
    if (!v) return "Código obrigatório.";
    if (!/^\d{6}$/.test(v)) return "Informe 6 dígitos numéricos.";
    return null;
  }

  validateCodeField() {
    const error = this.validateCode(this.codeInput.value);
    if (error) {
      this.codeInput.classList.add("is-invalid");
      const feedback = this.codeInput.nextElementSibling;
      if (feedback) feedback.textContent = error;
      return false;
    }
    this.codeInput.classList.add("is-valid");
    return true;
  }

  validateForm() {
    const ok = this.validateCodeField();
    if (!ok) {
      this.form.classList.add("shake");
      setTimeout(() => this.form.classList.remove("shake"), 300);
    }
    return ok;
  }

  setLoading(isLoading) {
    this.activateBtn.disabled = isLoading;
    this.codeInput.disabled = isLoading;
    this.copyBtn.disabled = isLoading;
    this.regenBtn.disabled = isLoading;

    const text = this.activateBtn.querySelector(".btn-text");
    const spinner = this.activateBtn.querySelector(".spinner-border");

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

  async handleCopy() {
    const value = (this.secretInput.value || "").trim();
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
      this.copyToast.classList.remove("d-none");
      setTimeout(() => this.copyToast.classList.add("d-none"), 1500);
    } catch (err) {
      console.error(err);
      this.showError("Não foi possível copiar. Copie manualmente a chave.");
    }
  }

  async handleRegenerate() {
    this.errorBox.textContent = "";
    this.codeInput.value = "";
    this.codeInput.classList.remove("is-invalid", "is-valid");

    try {
      const data = await fetchData("/auth/2fa/totp/setup/reset", "POST");

      if (data?.qrImageUrl) {
        this.qrImg.src = data.qrImageUrl;
        this.qrHint.textContent = "Escaneie com o app autenticador";
      } else {
        this.qrHint.textContent = "QR Code indisponível. Use a chave manual.";
      }

      this.secretInput.value = data?.secret || "";
    } catch (err) {
      console.error(err);
      this.showError("Não foi possível gerar uma nova chave agora.");
    }
  }

  async handleSubmit(e) {
    e.preventDefault();
    if (this.activateBtn.disabled) return;
    if (!this.validateForm()) return;

    this.setLoading(true);

    const payload = {
      code: this.codeInput.value.trim(),
    };

    try {
      const response = await fetchData(
        "/auth/2fa/totp/enable",
        "POST",
        payload,
      );

      if (response) localStorage.setItem("user", JSON.stringify(response));

      history.pushState(null, null, "/settings/security");
      window.dispatchEvent(new PopStateEvent("popstate"));
    } catch (err) {
      console.error(err);
      const msg =
        err && err.message
          ? err.message
          : "Código inválido. Verifique no app autenticador e tente novamente.";
      this.showError(msg);
      this.codeInput.classList.add("is-invalid");
      this.codeInput.select();
    } finally {
      this.setLoading(false);
    }
  }

  destroy() {
    this.form?.removeEventListener("submit", this.handleSubmit);
    this.codeInput?.removeEventListener("input", this.handleInput);
    this.codeInput?.removeEventListener("blur", this.handleBlur);
    this.copyBtn?.removeEventListener("click", this.handleCopy);
    this.regenBtn?.removeEventListener("click", this.handleRegenerate);
  }
}
