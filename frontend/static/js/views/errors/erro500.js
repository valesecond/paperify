import AbstractView from "../AbstractView.js";

export default class extends AbstractView {
  constructor(params) {
    super(params);
    this.setTitle("500 - Erro interno");

    this.onMouseMove = this.onMouseMove.bind(this);
    this.onMouseLeave = this.onMouseLeave.bind(this);

    this.handleRetry = this.handleRetry.bind(this);
    this.handleReport = this.handleReport.bind(this);

    this.rafPending = false;
    this.lastX = 0;
    this.lastY = 0;
    this.reduceMotion = false;

    this.chars = [];
    this.particles = [];
  }

  async getMenu() {
    return ``;
  }

  async getHtml() {
    // ✅ mais ícones de fundo, porém leves
    const icons = [
      "bug",
      "exclamation-triangle",
      "exclamation-octagon",
      "shield-lock",
      "file-earmark-text",
      "file-code",
      "code-slash",
      "cpu",
      "activity",
      "arrow-repeat",
      "cloud-slash",
    ];

    const isSmall = window.matchMedia("(max-width: 520px)").matches;
    const count = isSmall ? 22 : 36;

    const generateParticles = (count) => {
      return Array.from({ length: count })
        .map(() => {
          const icon = icons[Math.floor(Math.random() * icons.length)];
          const top = Math.random() * 100;
          const left = Math.random() * 100;
          const delay = Math.random() * 18;
          const dur = 10 + Math.random() * 10; // 10–20s
          const opacity = 0.18 + Math.random() * 0.22; // 0.18–0.40
          const size = Math.random() < 0.5 ? "fs-4" : "fs-3";
          return `
            <div class="particle text-success ${size}"
                 style="top:${top}%; left:${left}%; animation-delay:${delay}s; animation-duration:${dur}s; opacity:${opacity};">
              <i class="bi bi-${icon}"></i>
            </div>
          `;
        })
        .join("");
    };

    return `
    <div class="d-flex justify-content-center align-items-center vh-100 w-100 position-relative overflow-hidden"
         style="background: linear-gradient(135deg,#0d0d0d,#1a1a1a);">

      <div class="particles-layer">
        ${generateParticles(count)}
      </div>

      <div class="text-center position-relative px-4" style="z-index: 2; color: #fff; max-width: 1100px; padding: 2rem;">
        <!-- 500 grande e interativo (mesmo feeling do 404) -->
        <h1 class="display-1 fw-bold text-success interactive-500" aria-hidden="true">
          <span class="char">5</span><span class="char">0</span><span class="char">0</span>
        </h1>

        <div class="mt-3 info-block">
          <h2 class="mb-2 text-light">Erro interno</h2>
          <p class="mb-4 text-light opacity-75">
            O servidor falhou ao processar sua solicitação. Tente novamente.
          </p>

          <div id="reportToast" class="mt-3 d-none">
            <div class="alert alert-success d-inline-flex align-items-center gap-2 mb-0">
              <i class="bi bi-check-circle-fill"></i>
              <span class="small">Relatório copiado. Cole no suporte.</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <style>
      /* Partículas */
      .particles-layer{
        position:absolute; inset:0;
        pointer-events:none;
        z-index:1;
      }

      .particle{
        position:absolute;
        animation: fly 14s infinite linear;
        display:flex; align-items:center; justify-content:center;
        transform-origin:center;
        will-change: transform;
        filter: drop-shadow(0 6px 16px rgba(0,0,0,.35));
      }

      @keyframes fly {
        0%{transform:translate(0,0) rotate(0deg);}
        25%{transform:translate(26px,18px) rotate(10deg);}
        50%{transform:translate(-20px,36px) rotate(-10deg);}
        75%{transform:translate(34px,-18px) rotate(14deg);}
        100%{transform:translate(0,0) rotate(0deg);}
      }

      /* 500 interativo (igual vibe do 404) */
      .interactive-500{
        display:inline-flex;
        gap:0.6rem;
        justify-content:center;
        align-items:center;
        white-space:nowrap;
        line-height:0.85;
        font-size:clamp(90px,20vw,200px);
        letter-spacing:0.02em;
        margin:0;
        animation:pulse 2s ease-in-out infinite;
        will-change: transform;
      }

      @keyframes pulse{
        0%{transform:scale(1);}
        50%{transform:scale(1.03);}
        100%{transform:scale(1);}
      }

      .interactive-500 .char{
        display:inline-block;
        transition: transform 280ms cubic-bezier(.22,.9,.3,1), color 220ms, opacity 420ms;
        transform-style: preserve-3d;
        will-change: transform;
      }

      /* Texto */
      .info-block h2 { font-size:1.75rem; margin-top:0.6rem; }
      .info-block p { font-size:1rem; margin-bottom:0.5rem; }

      /* Botão "principal" no mesmo estilo do 404 */
      .btn-home{
        font-size: 1.1rem;
        font-weight: 700;
        padding: 0.65rem 1.5rem;
        border-radius: 0.6rem;
        color: #fff;
        background: linear-gradient(135deg, #28a745, #218838);
        box-shadow: 0 4px 12px rgba(0,0,0,0.25);
        overflow: hidden;
        position: relative;
        transition: all 0.3s ease;
        border: none;
      }

      .btn-home::before{
        content:'';
        position:absolute;
        top:-50%;
        left:-50%;
        width:200%;
        height:200%;
        background: linear-gradient(120deg, rgba(255,255,255,0.15), rgba(255,255,255,0));
        transform: rotate(45deg);
        transition: all 0.5s ease;
      }

      .btn-home:hover::before { top:-10%; left:-10%; }
      .btn-home:hover { transform: scale(1.05); box-shadow: 0 6px 18px rgba(0,0,0,0.35); }

      @media(max-width:520px){
        .interactive-500 { font-size:clamp(72px,34vw,120px); gap:0.3rem; }
        .info-block h2 { font-size:1.25rem; }
      }

      /* ✅ prefers-reduced-motion */
      @media (prefers-reduced-motion: reduce) {
        .particle { animation: none !important; opacity: 0.18 !important; }
        .interactive-500 { animation: none !important; }
        .interactive-500 .char { transition: none !important; transform: none !important; }
        .btn-home, .btn-home::before { transition: none !important; }
      }
    </style>
    `;
  }

  afterRender() {
    this.reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    this.retryBtn = document.getElementById("retryBtn");
    this.reportBtn = document.getElementById("reportBtn");
    this.toast = document.getElementById("reportToast");

    this.retryBtn?.addEventListener("click", this.handleRetry);
    this.reportBtn?.addEventListener("click", this.handleReport);

    this.chars = Array.from(
      document.querySelectorAll(".interactive-500 .char"),
    );
    this.particles = Array.from(document.querySelectorAll(".particle"));

    this.particles.forEach((p) => {
      p.dataset.baseX = "0";
      p.dataset.baseY = "0";
    });

    // ✅ anima entrada (SPA safe)
    if (!this.reduceMotion) {
      this.chars.forEach((ch, i) => {
        ch.style.opacity = "0";
        ch.style.transform = "translateY(8px) scale(0.98)";
        setTimeout(
          () => {
            ch.style.opacity = "1";
            ch.style.transform = "translateY(0) scale(1)";
          },
          60 + i * 80,
        );

        // reset da transição após o "intro" para manter o hover suave
        setTimeout(() => {
          ch.style.opacity = "";
        }, 900);
      });

      document.addEventListener("mousemove", this.onMouseMove, {
        passive: true,
      });
      document.addEventListener("mouseleave", this.onMouseLeave, {
        passive: true,
      });
    }
  }

  onMouseMove(e) {
    this.lastX = e.clientX;
    this.lastY = e.clientY;

    if (this.rafPending) return;
    this.rafPending = true;

    requestAnimationFrame(() => {
      this.rafPending = false;

      const x = this.lastX;
      const y = this.lastY;

      // chars (repel)
      const maxDist = 170;
      const maxPush = 26;

      for (const ch of this.chars) {
        const rect = ch.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        const dx = cx - x;
        const dy = cy - y;
        const dist = Math.hypot(dx, dy);

        if (dist < maxDist && dist > 0.1) {
          const force = (maxDist - dist) / maxDist;
          const pushX = (dx / dist) * (maxPush * force);
          const pushY = (dy / dist) * (maxPush * force);
          const scale = 1 + 0.08 * force;

          ch.style.transform = `translate(${pushX.toFixed(2)}px, ${pushY.toFixed(
            2,
          )}px) scale(${scale.toFixed(3)})`;
          ch.style.color = `rgba(40,167,69,${(0.8 + 0.2 * force).toFixed(3)})`;
        } else {
          ch.style.transform = "translate(0,0) scale(1)";
          ch.style.color = "";
        }
      }

      // partículas (parallax sutil)
      const offsetX = ((x % 90) - 45) / 90;
      const offsetY = ((y % 90) - 45) / 90;

      for (const p of this.particles) {
        const baseX = parseFloat(p.dataset.baseX) || 0;
        const baseY = parseFloat(p.dataset.baseY) || 0;

        // leve, não “balança” demais
        p.style.transform = `translate(${(baseX + offsetX).toFixed(
          3,
        )}px, ${(baseY + offsetY).toFixed(3)}px)`;
      }
    });
  }

  onMouseLeave() {
    for (const ch of this.chars) {
      ch.style.transform = "translate(0,0) scale(1)";
      ch.style.color = "";
    }
  }

  handleRetry() {
    // ✅ tenta re-renderizar sem refresh total
    history.pushState(null, null, location.pathname);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }

  async handleReport() {
    const payload = {
      app: "Paperify",
      error: "500_INTERNAL",
      path: location.pathname,
      time: new Date().toISOString(),
      userAgent: navigator.userAgent,
    };

    const text = [
      "Paperify • Relatório de Erro",
      "Tipo: 500_INTERNAL",
      `Rota: ${payload.path}`,
      `Data/Hora: ${payload.time}`,
      `Navegador: ${payload.userAgent}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      this.toast?.classList.remove("d-none");
      setTimeout(() => this.toast?.classList.add("d-none"), 2500);
    } catch (e) {
      alert(text);
    }
  }

  destroy() {
    this.retryBtn?.removeEventListener("click", this.handleRetry);
    this.reportBtn?.removeEventListener("click", this.handleReport);

    document.removeEventListener("mousemove", this.onMouseMove);
    document.removeEventListener("mouseleave", this.onMouseLeave);

    this.chars = [];
    this.particles = [];
    this.rafPending = false;
  }
}
