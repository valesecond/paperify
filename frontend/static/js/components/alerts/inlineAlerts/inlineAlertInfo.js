import InlineAlertBase from "./inlineAlertBase.js";

export default function InlineAlertInfo(message, options = {}) {
  return InlineAlertBase({
    type: "info",
    icon: "info-circle-fill",
    title: "Info",
    message,
    ...options,
  });
}
