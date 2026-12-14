// Geração da mensagem final e envio ao WhatsApp oficial da LHL,
// preservando UTMs / gclid / fbclid via campaign-params.ts.
//

import { gasConsultorPhotos } from "@/lib/sheets-gateway.functions";
import { WHATSAPP_NUMBER } from "@/lib/orders-storage";
import { appendCampaignParams, getCampaignParams } from "@/lib/campaign-params";
import { type ConsultorState } from "./types";
import { createLeadOnSheet, detectOrigem, type LeadInput } from "@/lib/leads-api";

function detectDevice(): "mobile" | "tablet" | "desktop" {
  if (typeof window === "undefined") return "desktop";
  const w = window.innerWidth;
  if (w < 640) return "mobile";
  if (w < 1024) return "tablet";
  return "desktop";
}

function detectBrowser(): string {
  if (typeof navigator === "undefined") return "unknown";
  const ua = navigator.userAgent;
  if (/Edg\//.test(ua)) return "Edge";
  if (/Chrome\//.test(ua)) return "Chrome";
  if (/Safari\//.test(ua) && !/Chrome/.test(ua)) return "Safari";
  if (/Firefox\//.test(ua)) return "Firefox";
  return "Other";
}

function formatDate(iso?: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
  return m ? `${m[3]}/${m[2]}/${m[1]}` : (iso || "-");
}

export function buildWhatsappMessage(state: ConsultorState): string {
  const a = state.answers;

  const lines: string[] = [
    "🎉 Novo atendimento pelo Consultor LHL",
    "",
    `Nome: ${a.name || "-"}`,
    `Data da festa: ${a.dateSkipped ? "Ainda a definir" : formatDate(a.date)}`,
    `Cidade: ${a.city || "-"}`,
  ];
  if (a.age) lines.push(`Idade: ${a.age}`);
  if (a.venue) lines.push(`Local: ${a.venue}`);

  lines.push("", "Modalidade: Festa com montagem");

  lines.push(`Plano: ${a.plan || "A definir"}`, `Evento: ${a.eventType || "-"}`, `Referência: ${a.referenceKind || "-"}`, `Código: ${a.referenceCode || "-"}`, `Link: ${a.referenceUrl || "-"}`);
  lines.push("", `Tema: ${a.theme || "-"}${a.themeIsCustom ? " (personalizado)" : ""}`);
  if (a.phone) lines.push(`WhatsApp: ${a.phone}`);
  if (a.themeId && !a.themeIsCustom) lines.push(`Arte (id): ${a.themeId}`);
  if (a.themeImageUrl) lines.push(`Imagem escolhida: ${a.themeImageUrl}`);
  for (const url of a.referenceUrls || []) lines.push(`Foto de referência: ${url}`);

  lines.push(
    "",
    `Possuo foto de referência: ${a.hasReferencePhoto ? "Sim" : "Não"}`,
    "",
    "Origem: Consultor de Festas LHL",
  );
  return lines.join("\n");
}

export function buildWhatsappUrl(state: ConsultorState): string {
  const text = buildWhatsappMessage(state);
  const base = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  return appendCampaignParams(base);
}

// Registra o lead no mesmo backend usado pelo restante do site.
// Deduplica por sessão: uma vez enviado, não envia de novo até fechar a aba.
const SESSION_LEAD_KEY = "lhl_consultor_lead_sent_2027";

export async function submitConsultorLead(state: ConsultorState, photos?: Array<{ mimeType: string; base64: string }>): Promise<{ ok: boolean; id?: string; referenceUrls?: string[] }> {
  const a = state.answers;
  if (a.submittedLeadId && !photos?.length) return { ok: true, id: a.submittedLeadId, referenceUrls: a.referenceUrls };
  if (!photos?.length && typeof window !== "undefined") {
    try {
      const already = sessionStorage.getItem(SESSION_LEAD_KEY);
      if (already) return { ok: true, id: already };
    } catch { /* noop */ }
  }

  const params = getCampaignParams();
  const pageUrl = typeof window !== "undefined" ? window.location.href : "";
  const userAgent = typeof navigator !== "undefined" ? navigator.userAgent : "";
  const qualified = Boolean(a.plan || a.referenceCode || a.referenceUrl || (a.themeId && !a.themeIsCustom));

  const input: LeadInput = {
    nome: a.name || "",
    whatsapp: a.phone || "",
    dataFesta: a.dateSkipped ? "" : (a.date || ""),
    tema: a.theme || "",
    submittedAt: new Date().toISOString(),
    pageUrl,
    userAgent,
    device: detectDevice(),
    browser: detectBrowser(),
    utm_source: params.utm_source,
    utm_medium: params.utm_medium,
    utm_campaign: params.utm_campaign,
    utm_content: params.utm_content,
    utm_term: params.utm_term,
    gclid: params.gclid,
    fbclid: params.fbclid,
    modalidade: "Festa com montagem",
    modelo: a.plan || "Ainda não definido",
    imagemReferencia: a.themeImageUrl || undefined,
    origem: detectOrigem({ ...params, pageUrl }),
    tipoSolicitacao: "consultor-festas-lhl",
    themeId: a.themeId || "",
    descricao: [
      a.city ? `Cidade: ${a.city}` : "",
      a.venue ? `Local: ${a.venue}` : "",
      a.age ? `Idade: ${a.age}` : "",
      `Evento: ${a.eventType || "-"}`,
      `Plano: ${a.plan || "-"}`,
      `Referência: ${a.referenceKind || "-"} | ${a.referenceCode || ""} | ${a.referenceUrl || ""}`,
      a.hasReferencePhoto ? "Possui foto de referência" : "",
    ].filter(Boolean).join(" | "),
    qualified,
    qualificationReason: qualified
      ? (a.plan ? "plan_chosen" : "catalog_theme")
      : "",
    leadStage: "NEW",
  };

  try {
    if (photos?.length) {
      const { text } = await gasConsultorPhotos({ data: { body: input, photos } });
      const result = JSON.parse(text);
      if (!result.ok || !result.id || !Array.isArray(result.referenceUrls) || result.referenceUrls.length !== photos.length || !result.referenceUrls.every((url: unknown) => typeof url === "string" && url.startsWith("https://drive.google.com/"))) return { ok: false };
      return { ok: true, id: result.id, referenceUrls: result.referenceUrls };
    }
    const res = await createLeadOnSheet(input);
    if (res?.ok && typeof window !== "undefined") {
      try { sessionStorage.setItem(SESSION_LEAD_KEY, res.id || "1"); } catch { /* noop */ }
    }
    return { ok: !!res?.ok, id: res?.id };
  } catch {
    // Falha silenciosa: nunca bloquear o cliente de seguir para o WhatsApp.
    return { ok: false };
  }
}
