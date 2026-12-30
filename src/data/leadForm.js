// Choices in the demo form. Shared by the form (src/components/LeadForm.jsx) and the contact API
// (server/contact.js), so the server always accepts exactly what the form offers.
export const LIVE_SITES = ["None yet", "1", "2 to 5", "6 to 10", "11 to 25", "More than 25"];
export const PAINS = [
  "Material going missing", "Subcontractor bills", "Late RA billing",
  "Daily progress reports", "Accounts not matching site", "Something else",
];
export const NOTE_MAX = 1000;
