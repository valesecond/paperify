import AlertBase from "./toastAlertBase.js";

export default function AlertInfo(message, options = {}) {
  return AlertBase({
    type: "info",
    icon: "info-circle-fill",
    title: "Informação",
    message,
    ...options,
  });
}
