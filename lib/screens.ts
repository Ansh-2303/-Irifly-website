// Real Irifly CRM screens from the demo account. The data in them is demo data, not company figures.
// A name with no file yet renders as an empty, labelled frame: never a drawn interface.
export const screens = {
  "crm-dashboard": "Irifly CRM dashboard for a demo company: the day's greeting, new leads, units sold, overdue follow-ups and unit availability",
  "crm-leads-board": "Irifly CRM leads board: leads in columns by stage, from new to site visit, each with budget and follow-up",
  "crm-properties": "Irifly CRM properties: unit cards with price, status such as available or booked, and location",
  "crm-booking": "One booking in Irifly CRM: payment schedule, amounts paid, balance and an overdue instalment",
  "crm-sales-overview": "Irifly CRM sales overview: monthly targets, trend chart and team table",
  "crm-site-overview": "Irifly CRM construction overview: progress by project, late stages and spend by category",
} as const;
export type ScreenName = keyof typeof screens;
