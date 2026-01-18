import AlertBase from "./toastAlertBase.js";

export default function AlertWarning(message, options = {}) {
  return AlertBase({
    type: "warning",
    icon: "exclamation-circle-fill",
    title: "Atenção",
    message,
    ...options,
  });
}
