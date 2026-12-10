/**
 * Envio do e-mail de lead ao comercial (Brevo via gateway do Lovable).
 * Usado só dentro de handlers de createServerFn: lê segredos de process.env.
 */
const esc = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );

/** Destinatário único dos leads do site (contato e reserva do OrkeSSTra). Sobrescreva com LEAD_EMAIL_DESTINO. */
export const EMAIL_DESTINO_LEADS = "lead.grupoaltamed@gmail.com";
export const destinoLeads = () => process.env["LEAD_EMAIL_DESTINO"]?.trim() || EMAIL_DESTINO_LEADS;

export async function enviarEmailComercial(
  titulo: string,
  assunto: string,
  rows: [string, string][],
) {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const brevoKey = process.env["BREVO_API_KEY"];
  if (!lovableKey || !brevoKey) throw new Error("Envio de e-mail não configurado");
  const html = `<div style="font-family:Arial,sans-serif;color:#222"><h2 style="color:#0f6b6b">${esc(titulo)}</h2>${rows
    .map(([k, v]) => `<p><strong>${esc(k)}:</strong> ${esc(v || "—")}</p>`)
    .join("")}</div>`;
  const res = await fetch("https://connector-gateway.lovable.dev/brevo/smtp/email", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${lovableKey}`,
      "X-Connection-Api-Key": brevoKey,
    },
    body: JSON.stringify({
      sender: { name: "Site Grupo Altamed", email: "grupoaltamedbb@gmail.com" },
      to: [{ email: destinoLeads() }],
      subject: assunto,
      htmlContent: html,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    // Só o status: o corpo da resposta pode ecoar dados pessoais do lead.
    console.error(`[lead-email] Brevo falhou status=${res.status}`);
    throw new Error(`Falha no envio [${res.status}]`);
  }
}
