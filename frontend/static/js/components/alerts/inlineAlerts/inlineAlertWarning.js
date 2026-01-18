import InlineAlertBase from "./inlineAlertBase.js";

export default function InlineAlertWarning(message, options = {}) {
  return InlineAlertBase({
    type: "warning",
    icon: "exclamation-triangle-fill",
    title: "Atenção",
    message,
    ...options,
  });
}
