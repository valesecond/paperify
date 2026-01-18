import Handlebars from "handlebars";

export async function buildHtml(template, data = {}) {
  const { html } = template;

  if (!html) {
    throw new Error("Template HTML obrigatório");
  }

  // Compila o HTML do usuário, substituindo {{placeholders}}
  const compile = Handlebars.compile(html);
  return compile(data);
}
