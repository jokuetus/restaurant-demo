// Tracking léger : les events de la spec sont poussés dans window.dataLayer
// et loggés en console (à brancher sur l'outil analytics réel plus tard).
export function track(event, properties = {}) {
  const payload = { event, ...properties, ts: Date.now() };
  (window.dataLayer ??= []).push(payload);
  console.info("[tracking]", payload);
}
