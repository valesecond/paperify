import AbstractView from "../AbstractView.js";

export default class extends AbstractView {
  constructor(params) {
    super(params);
    this.setTitle("404 - Página não encontrada");

    // ✅ bind handlers pra poder remover no destroy()
    this.onMouseMove = this.onMouseMove.bind(this);
    this.onMouseLeave = this.onMouseLeave.bind(this);
    this.onResize = this.onResize.bind(this);

    // ✅ state interno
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
    const pdfIcons = [
      "file",
      "file-text",
      "file-earmark-text",
      "file-earmark-code",
    ];
    const htmlIcons = ["code-slash", "file-code"];

    const generateParticles = (icons, count) => {
      return Array.from({ length: count })
        .map(() => {
          const icon = icons[Math.floor(Math.random() * icons.length)];
          const top = Math.random() * 100;
          const left = Math.random() * 100;
          const delay = Math.random() * 15;
          return `<div class="particle text-success fs-4" data-type="icon" style="top:${top}%; left:${left}%; animation-delay:${delay}s;">
                    <i class="bi bi-${icon}"></i>
                  </div>`;
        })
        .join("");
    };

    // ✅ reduz partículas no mobile pra performance (sem mudar o efeito)
    const pdfCount = window.matchMedia("(max-width: 520px)").matches ? 10 : 15;
    const htmlCount = window.matchMedia("(max-width: 520px)").matches ? 10 : 15;

    return `
    <div class="d-flex justify-content-center align-items-center vh-100 w-100 position-relative overflow-hidden"
         style="background: linear-gradient(135deg,#0d0d0d,#1a1a1a);">

      <!-- Partículas PDFs -->
      <div class="particles-layer layer1">
        ${generateParticles(pdfIcons, pdfCount)}
      </div>

      <!-- Partículas HTML / Código -->
      <div class="particles-layer layer2">
        ${generateParticles(htmlIcons, htmlCount)}
      </div>

      <!-- Conteúdo central -->
      <div class="text-center position-relative" style="z-index: 2; color: #fff; max-width: 1100px; padding: 2rem;">
        <h1 class="display-1 fw-bold text-success interactive-404" aria-hidden="true">
          <span class="char">4</span><span class="char">0</span><span class="char">4</span>
        </h1>

        <div class="mt-3 info-block" style="z-index:2;">
          <h2 class="mb-2 text-light">Ops! Página não encontrada</h2>
          <p class="mb-4 text-light">A página que você está procurando não existe ou foi removida.</p>

          <!-- ✅ SPA friendly -->
          <a href="/" data-link class="btn btn-home d-inline-flex align-items-center">
            <i class="bi bi-arrow-left me-2"></i> Home
          </a>
        </div>
      </div>
    </div>

    <style>
      /* Partículas */
      .particles-layer { position:absolute; top:0; left:0; width:100%; height:100%; pointer-events:none; z-index:1; }
      .particle {
        position:absolute;
        opacity:0.65;
        animation: fly 12s infinite linear;
        display:flex; align-items:center; justify-content:center;
        transform-origin:center;
        will-change: transform;
      }
      @keyframes fly {
        0%{transform:translate(0,0) rotate(0deg);}
        25%{transform:translate(30px,20px) rotate(10deg);}
        50%{transform:translate(-20px,40px) rotate(-10deg);}
        75%{transform:translate(40px,-20px) rotate(15deg);}
        100%{transform:translate(0,0) rotate(0deg);}
      }

      /* 404 interativo */
      .interactive-404 {
        display:inline-flex; gap:0.6rem; justify-content:center; align-items:center;
        white-space:nowrap; line-height:0.85;
        font-size:clamp(90px,20vw,200px);
        letter-spacing:0.02em; margin:0;
        animation:pulse 2s ease-in-out infinite;
        will-change: transform;
      }
      @keyframes pulse { 0%{transform:scale(1);}50%{transform:scale(1.03);}100%{transform:scale(1);} }
      .interactive-404 .char {
        display:inline-block;
        transition: transform 280ms cubic-bezier(.22,.9,.3,1), color 220ms, opacity 420ms;
        transform-style: preserve-3d;
        will-change: transform;
      }

      /* Texto abaixo */
      .info-block h2 { font-size:1.75rem; margin-top:0.6rem; }
      .info-block p { font-size:1rem; margin-bottom:0.5rem; }

      /* Botão Home */
      .btn-home {
        font-size: 1.1rem;
        font-weight: 600;
        padding: 0.65rem 1.5rem;
        border-radius: 0.6rem;
        color: #fff;
        background: linear-gradient(135deg, #28a745, #218838);
        box-shadow: 0 4px 12px rgba(0,0,0,0.25);
        overflow: hidden;
        position: relative;
        transition: all 0.3s ease;
      }
      .btn-home::before {
        content: '';
        position: absolute;
        top: -50%;
        left: -50%;
        width: 200%;
        height: 200%;
        background: linear-gradient(120deg, rgba(255,255,255,0.15), rgba(255,255,255,0));
        transform: rotate(45deg);
        transition: all 0.5s ease;
      }
      .btn-home:hover::before { top: -10%; left: -10%; transition: all 0.5s ease; }
      .btn-home:hover { transform: scale(1.05); box-shadow: 0 6px 18px rgba(0,0,0,0.35); }

      @media(max-width:520px){
        .interactive-404 { font-size:clamp(72px,34vw,120px); gap:0.3rem; }
        .info-block h2 { font-size:1.25rem; }
      }

      /* ✅ prefers-reduced-motion */
      @media (prefers-reduced-motion: reduce) {
        .particle { animation: none !important; opacity: 0.25; }
        .interactive-404 { animation: none !important; }
        .interactive-404 .char { transition: none !important; transform: none !important; }
        .btn-home, .btn-home::before { transition: none !important; }
      }
    </style>
    `;
  }

  afterRender() {
    // ✅ detecta reduced motion e desliga interações pesadas
    this.reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    this.chars = Array.from(
      document.querySelectorAll(".interactive-404 .char"),
    );
    this.particles = Array.from(document.querySelectorAll(".particle"));

    // base offsets (se quiser evoluir depois)
    this.particles.forEach((p) => {
      p.dataset.baseX = "0";
      p.dataset.baseY = "0";
    });

    // ✅ anima entrada (equivalente ao window load, mas SPA safe)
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
      });
    }

    // ✅ listeners globais (removidos no destroy)
    if (!this.reduceMotion) {
      document.addEventListener("mousemove", this.onMouseMove, {
        passive: true,
      });
      document.addEventListener("mouseleave", this.onMouseLeave, {
        passive: true,
      });
      window.addEventListener("resize", this.onResize, { passive: true });
    }
  }

  onResize() {
    // reserva pra futuro; mantém o padrão de ter o listener controlado
  }

  onMouseMove(e) {
    this.lastX = e.clientX;
    this.lastY = e.clientY;

    // ✅ throttle por rAF (performance)
    if (this.rafPending) return;
    this.rafPending = true;

    requestAnimationFrame(() => {
      this.rafPending = false;

      const x = this.lastX;
      const y = this.lastY;

      // chars (efeito de repelir)
      const maxDist = 160;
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

          ch.style.transform = `translate(${pushX.toFixed(2)}px, ${pushY.toFixed(2)}px) scale(${scale.toFixed(3)})`;
          ch.style.color = `rgba(40,167,69,${(0.8 + 0.2 * force).toFixed(3)})`;
        } else {
          ch.style.transform = "translate(0,0) scale(1)";
          ch.style.color = "";
        }
      }

      // partículas (parallax leve)
      const offsetX = ((x % 80) - 40) / 80;
      const offsetY = ((y % 80) - 40) / 80;

      for (const p of this.particles) {
        const baseX = parseFloat(p.dataset.baseX) || 0;
        const baseY = parseFloat(p.dataset.baseY) || 0;
        p.style.transform = `translate(${(baseX + offsetX).toFixed(3)}px, ${(baseY + offsetY).toFixed(3)}px)`;
      }
    });
  }

  onMouseLeave() {
    for (const ch of this.chars) {
      ch.style.transform = "translate(0,0) scale(1)";
      ch.style.color = "";
    }
  }

  destroy() {
    // ✅ limpa listeners globais (SPA-friendly)
    if (!this.reduceMotion) {
      document.removeEventListener("mousemove", this.onMouseMove);
      document.removeEventListener("mouseleave", this.onMouseLeave);
      window.removeEventListener("resize", this.onResize);
    }

    // ✅ limpa refs
    this.chars = [];
    this.particles = [];
    this.rafPending = false;
  }
}
