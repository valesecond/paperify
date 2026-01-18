import AlertBase from "./toastAlertBase.js";

export default function AlertError(message, options = {}) {
  return AlertBase({
    type: "danger",
    icon: "exclamation-triangle-fill",
    title: "Erro",
    message,
    ...options,
  });
}
