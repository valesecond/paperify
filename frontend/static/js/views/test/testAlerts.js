import AbstractView from "../AbstractView.js";

export default class extends AbstractView {
  constructor(params) {
    super(params);
    this.setTitle("Teste Alerts");
  }

  async onMounted() {
    // 🔔 Toasts (igual você já fez)
    this.toastAlert.success("Sucesso! Tudo ok.", { autoClose: 2000 });
    this.toastAlert.info("Info: isso é um teste.", { autoClose: 0 });
    this.toastAlert.warning("Atenção: cuidado!", { autoClose: 4000 });
    this.toastAlert.error("Erro: algo deu ruim.", { dismissible: true });

    // 📌 Inline Alerts
    this.inlineAlert.success("Inline sucesso 🎉").renderInto("#inlineAlerts");
    this.inlineAlert.info("Inline info ℹ️").renderInto("#inlineAlerts");
    this.inlineAlert.warning("Inline warning ⚠️").renderInto("#inlineAlerts");
    this.inlineAlert.error("Inline erro ❌").renderInto("#inlineAlerts");
  }

  async getHtml() {
    return `
      <div class="p-5">
        <h1>Tela de Teste</h1>

        <div
          id="inlineAlerts"
          class="mt-4 d-flex flex-column gap-2"
        ></div>
      </div>
    `;
  }
}
