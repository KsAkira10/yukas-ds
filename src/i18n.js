// YuKAS DS — i18n mínimo (ESM)
// Uso: <span data-i18n="actions.save"></span> + setLocale('en')
// Regras: nenhum texto de interface hardcoded em componente;
// datas/números/moeda sempre via Intl; dir=rtl automático.
export const messages = {
  "pt-BR": {
    "actions.save": "Salvar", "actions.cancel": "Cancelar", "actions.continue": "Continuar",
    "actions.back": "Voltar", "actions.contact": "Falar comigo", "actions.theme": "Tema",
    "actions.disabled": "Desabilitado",
    "a11y.skipToContent": "Pular para o conteúdo",
    "a11y.toggleTheme": "Alternar tema claro/escuro",
    "a11y.mainNav": "Principal", "a11y.alertExamples": "Exemplos de alerta",
    "form.required": "Campo obrigatório",
    "feedback.success": "Tudo certo!", "feedback.error": "Algo deu errado.",
    "nav.colors": "Cores", "nav.components": "Componentes", "nav.form": "Formulário",
    "hero.eyebrow": "Design System · v0.1",
    "hero.title": "Uma identidade para tudo que a gente criar.",
    "hero.lead": "Tokens, componentes básicos e primitivos — acessíveis por leitor de tela, internacionalizados, responsivos e com conteúdo em HTML real para crawlers. Base Cloud Dancer, acento Aqua Splash, primária teal profundo.",
    "hero.ctaComponents": "Ver componentes", "hero.ctaColors": "Ver cores",
    "colors.title": "Cores",
    "colors.lead": "Cloud Dancer (2026) como base, Aqua Splash (2027) como acento, teal profundo como primária com contraste AA.",
    "swatch.cloud": "Cloud Dancer · base", "swatch.aqua": "Aqua Splash · acento",
    "swatch.primary": "Primária", "swatch.primaryHover": "Primária hover",
    "swatch.text": "Texto", "swatch.darkBg": "Fundo escuro",
    "components.title": "Componentes",
    "components.lead": "Botões, badges, cards e alertas em HTML semântico, foco visível e alvo de toque mínimo de 44px.",
    "card.eyebrow": "Capacidade global",
    "card.push": "Notificações reutilizáveis para qualquer time de produto.",
    "card.surveys": "Validação de produto com usuários reais, sem reinventar a roda.",
    "card.oauth": "Autenticação e autorização padronizadas para a plataforma.",
    "alert.success": "Sucesso — site publicado.",
    "alert.warning": "Atenção — domínio aguardando aprovação.",
    "alert.error": "Erro — algo falhou e precisa de ação.",
    "alert.info": "Info — novidade para você.",
    "form.title": "Formulário acessível",
    "form.lead": "Labels ligados aos campos, dicas e erros descritos para leitor de tela com aria-describedby.",
    "form.name": "Nome", "form.nameHint": "Como você quer ser chamado.",
    "form.email": "E-mail", "form.emailError": "Informe um e-mail válido.",
    "form.subject": "Assunto", "form.subjectPlatform": "Plataforma",
    "form.subjectProject": "Projeto", "form.subjectOther": "Outro",
    "form.newsletter": "Quero receber novidades",
    "footer.text": "YuKAS DS v0.1 · tokens + componentes acessíveis, i18n e responsivos · Cloud Dancer #F0EEE9 · Aqua Splash #85CFD2"
  },
  "en": {
    "actions.save": "Save", "actions.cancel": "Cancel", "actions.continue": "Continue",
    "actions.back": "Back", "actions.contact": "Contact me", "actions.theme": "Theme",
    "actions.disabled": "Disabled",
    "a11y.skipToContent": "Skip to content",
    "a11y.toggleTheme": "Toggle light/dark theme",
    "a11y.mainNav": "Main", "a11y.alertExamples": "Alert examples",
    "form.required": "Required field",
    "feedback.success": "All set!", "feedback.error": "Something went wrong.",
    "nav.colors": "Colors", "nav.components": "Components", "nav.form": "Form",
    "hero.eyebrow": "Design System · v0.1",
    "hero.title": "One identity for everything we create.",
    "hero.lead": "Tokens, basic and primitive components — screen-reader accessible, internationalized, responsive, with content in real HTML for crawlers. Cloud Dancer base, Aqua Splash accent, deep teal primary.",
    "hero.ctaComponents": "View components", "hero.ctaColors": "View colors",
    "colors.title": "Colors",
    "colors.lead": "Cloud Dancer (2026) as the base, Aqua Splash (2027) as the accent, deep teal as the primary with AA contrast.",
    "swatch.cloud": "Cloud Dancer · base", "swatch.aqua": "Aqua Splash · accent",
    "swatch.primary": "Primary", "swatch.primaryHover": "Primary hover",
    "swatch.text": "Text", "swatch.darkBg": "Dark background",
    "components.title": "Components",
    "components.lead": "Buttons, badges, cards and alerts in semantic HTML, visible focus and a minimum 44px touch target.",
    "card.eyebrow": "Global capability",
    "card.push": "Reusable notifications for any product team.",
    "card.surveys": "Product validation with real users, without reinventing the wheel.",
    "card.oauth": "Standardized authentication and authorization for the platform.",
    "alert.success": "Success — site published.",
    "alert.warning": "Warning — domain awaiting approval.",
    "alert.error": "Error — something failed and needs action.",
    "alert.info": "Info — something new for you.",
    "form.title": "Accessible form",
    "form.lead": "Labels tied to fields, hints and errors described for screen readers with aria-describedby.",
    "form.name": "Name", "form.nameHint": "How you would like to be called.",
    "form.email": "Email", "form.emailError": "Enter a valid email address.",
    "form.subject": "Subject", "form.subjectPlatform": "Platform",
    "form.subjectProject": "Project", "form.subjectOther": "Other",
    "form.newsletter": "I want to receive updates",
    "footer.text": "YuKAS DS v0.1 · tokens + accessible, i18n, responsive components · Cloud Dancer #F0EEE9 · Aqua Splash #85CFD2"
  }
};
const RTL = new Set(["ar", "he", "fa", "ur"]);
export function setLocale(locale, root = document) {
  const dict = messages[locale] ?? messages["pt-BR"];
  root.documentElement.lang = locale;
  root.documentElement.dir = RTL.has(locale.split("-")[0]) ? "rtl" : "ltr";
  root.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  root.querySelectorAll("[data-i18n-aria-label]").forEach(el => {
    const key = el.getAttribute("data-i18n-aria-label");
    if (dict[key]) el.setAttribute("aria-label", dict[key]);
  });
}
export const formatCurrency = (value, locale = "pt-BR", currency = "BRL") =>
  new Intl.NumberFormat(locale, { style: "currency", currency }).format(value);
export const formatDate = (date, locale = "pt-BR") =>
  new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(date);
