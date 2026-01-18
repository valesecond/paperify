import InlineAlertBase from "./inlineAlertBase.js";

export default function InlineAlertSuccess(message, options = {}) {
  return InlineAlertBase({
    type: "success",
    icon: "check-circle-fill",
    title: "Sucesso",
    message,
    ...options,
  });
}
