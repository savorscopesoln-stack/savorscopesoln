// ---------------------------------------------------------------------------
// PLACEHOLDER IMAGERY — sourced from Pexels (free license, no attribution
// required: https://www.pexels.com/license/). These are stand-ins for real
// SavorScope project photography, installation shots and behind-the-scenes
// images. They are clearly generic/illustrative — NOT presented anywhere on
// the site as SavorScope's own client work. Swap for real photography as it
// becomes available (see content/site.ts portfolio placeholders).
// ---------------------------------------------------------------------------

const p = (id: string, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const stock = {
  photography: [p("7694697"), p("8982780"), p("15954489"), p("1250282"), p("16967182"), p("320617")],
  videography: [p("19102538"), p("30396798"), p("5026523"), p("5563240"), p("2883160"), p("8390627"), p("8089248"), p("1117132")],
  design: [p("4623113"), p("326514"), p("20456575"), p("34155027"), p("16313660"), p("6224"), p("7147720"), p("4348401")],
  webdev: [p("6424589"), p("34803985"), p("4164418"), p("34803987")],
  security: [p("430208"), p("96612"), p("19782580"), p("5966513"), p("9229362"), p("4740157"), p("11384993"), p("18693311"), p("374103")],
};

export function pillarImage(pillar: "creative" | "digital" | "security", i = 0) {
  if (pillar === "creative") return stock.photography[i % stock.photography.length];
  if (pillar === "digital") return stock.webdev[i % stock.webdev.length];
  return stock.security[i % stock.security.length];
}
