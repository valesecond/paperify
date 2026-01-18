import InlineAlertBase from "./inlineAlertBase.js";

export default function InlineAlertError(message, options = {}) {
  return InlineAlertBase({
    type: "danger",
    icon: "x-circle-fill",
    title: "Erro",
    message,
    ...options,
  });
}
