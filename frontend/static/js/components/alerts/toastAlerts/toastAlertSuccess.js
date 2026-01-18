import AlertBase from "./toastAlertBase.js";

export default function AlertSuccess(message, options = {}) {
  return AlertBase({
    type: "success",
    icon: "check-circle-fill",
    title: "Sucesso",
    message,
    ...options,
  });
}
