// Loaded from data.json, built by the private App repo. Nothing here decides
// a zone; see zoneFor below.
fetch("data.json?v=6b1e40805c").then(r => r.json()).then(main).catch(() => {
  const lede = document.getElementById("lede");
  lede.textContent = "The zone data didn't load. Refresh the page to try again."; lede.hidden = false;
});

function main(DATA) {

// Every visible string lives here, one whole sentence per key (house rule for new products).
const STR = {
  title: "Which pay zone am I in?",
  lede: "Remote jobs often set pay by location zone, and every company draws its zones differently. Search by place, company, role or pay.",
  tipLabel: "More info",
  placeLabel: "Location",
  companyLabel: "Company",
  companyPh: "Any company",
  companyNoMatch: "No company matches \u201c{q}\u201d yet. Suggest one at hello@payzonemap.com.",
  companyKind: "Zones at",
  // Companies listed without zones or ranges (26 Nov), with the reason.
  othersHeading: "Other big employers we checked",
  othersIntro: "These companies aren't in the table above. The reason is beside each one.",
  othersNotRead: "Their careers site doesn't allow automated reads, so we haven't read their postings.",
  othersNoRange: "None of the {n} newest US postings we read on {date} showed a pay range.",
  othersKindNotRead: "not read",
  othersKindNoRange: "no pay range posted",
  companyRest: "everywhere else not listed above",
  companyUnlisted: "Not listed: {text}",
  companyOrder: "A place listed in a higher zone takes that zone.",
  // Decided 25 Nov: a company that posts one US range (GitHub) is listed
  // rather than left out, and says plainly that location still counts.
  oneRangeKind: "one US range",
  oneRangeCompanyKind: "Pay at",
  oneRangeBasis: "Location still counts: ",
  oneRangeNoLoc: "Location: their postings don't say whether it changes pay",
  oneRangeEverywhere: "everywhere in the US",
  oneRangeMeta: "One range for the whole US; the company publishes no zones.",
  // Decided 25 Nov: a company that posts a range per city and no zone list
  // (Twitch) shows its cities as places, not as a ranked scale.
  cityRank: "Ranges posted for cities here",
  onlyZoneRank: "The only zone they post",
  cityKind: "{n} cities",
  // "or state" since 26 Nov: Roku's city-zone ranges are per state.
  cityMeta: "Ranges are set per city or state; the company publishes no zone list.",
  companyClear: "Show all companies",
  mapShowingAll: "Showing: all companies (typical zone)",
  mapShowing: "Showing: {company}",
  zoneLine: "{zone}",
  placePh: "City or state",
  kindMetro: "Metro area",
  kindState: "Outside the listed metros",
  kindInMetro: "{county}, part of the {metro} metro",
  kindOutside: "{county}, outside the listed metros",
  optTown: "town",
  optCounty: "county",
  optMetro: "metro",
  optState: "rest of state",
  elsewhere: "Elsewhere in {state}",
  noMatch: "No place matches \u201c{q}\u201d. Try a nearby larger city or your state name.",
  example: "Example: Denver",
  lastPlace: "Your last place",
  // Place card (2 Dec): a short label under each number; the longer note is in its ? hint.
  allShort: "Prices",
  allWhat: "Prices vs. the US average (100), {year}",
  allWhatState: "{state} average vs. the US (100), {year}. Includes its cities.",
  housingShort: "Housing",
  housingWhat: "Housing costs vs. the US average",
  bandShort: "Cost of living",
  typicalShort: "{n} companies",
  above: "{n}% above",
  below: "{n}% below",
  even: "Even",
  bandWhat: "A rough band from the price index.",
  bands: ["Lower cost", "Near average", "Higher cost", "Very high cost"],
  mapHeading: "See the zones on a map",
  mapCompany: "Company",
  mapLoading: "Loading the map\u2026",
  mapFailed: "The map didn't load. The table below has every zone.",
  // The map in 3D (23 Dec).
  mapView: "Map view",
  mapFlat: "Flat",
  map3d: "3D",
  map3dBuilding: "Building the 3D map\u2026",
  map3dFailed: "The 3D map didn't load. Flat still works.",
  map3dLabel: "3D map: zones at {company}",
  map3dLabelAll: "3D map: the typical zone at each place",
  map3dTurnLeft: "Turn left",
  map3dTurnRight: "Turn right",
  map3dZoomIn: "Zoom in",
  map3dZoomOut: "Zoom out",
  map3dReset: "Reset view",
  mapCounty: "{county}, {st}: {place}. {zone} at {company}.",
  mapNotListed: "not listed",
  youAreHere: "Outlined: {place}",
  tableHeadingPlace: "Your zone at each company: {place}",
  tableHeadingExample: "Example: zones at each company for {place}",
  thCo: "Company",
  thZone: "Your zone",
  thWhy: "Why",
  thSrc: "Source",
  // 3 Dec: the zone table's sort and filter bar.
  tableSort: "Sort by",
  tableSortOpts: ["Company name", "Your zone", "Source site", "Newest published", "Newest checked"],
  tableKind: "Kind",
  tableKindOpts: ["All companies", "Zones by place", "A range per city", "One US range"],
  tableCount: "{n} of {total} companies shown",
  tableShowAll: "Show all {n} companies",
  tableFoldNot: "{n} companies with zones don't list {place}.",
  tableFoldOne: "{n} companies post one range for the whole US.",
  tableShowThem: "Show them",
  rank: "{band} of their scale: {pos} of {count} zones",
  rankShort: "{pos} of {count} zones",
  dependsCounty: "Depends on the county",
  dependsCountyHow: "Pick a town or county to see yours.",
  // A published pay scale (18 Dec, the federal General Schedule): shown in place of postings.
  scaleHeading: "{scale} pay, {year}",
  scaleIntro: "{zone}. Yearly pay with the locality payment included, from step 1 to step 10.",
  scaleCapped: "Top steps held at the {cap} cap",
  scaleNeedPlace: "Pick a place to see its pay table.",
  scaleNeedCounty: "Pick a town or county to see its pay table.",
  legendBand: "Zones {from} to {to} of {count}",
  companyZonesShow: "Show all {n} zones",
  pthGrade: "Grade",
  // 4 Dec: the details row's zone list and postings.
  moreZones: "Their zones",
  moreYours: "your zone",
  moreRoles: "Postings with a pay range in your zone",
  moreRolesNone: "No postings with a pay range in your zone (read {date}).",
  // 8 Dec: a company whose job board stopped allowing automated reads (Workday).
  moreRolesBlocked: "Postings not shown: their job board stopped allowing automated reads. Last read {date}.",
  moreRolesBlockedLast: "Their job board stopped allowing automated reads; these are from their last read, {date}.",
  moreRolesBlockedNone: "Their job board stopped allowing automated reads; none of the ranges from their last read, {date}, are for this zone.",
  moreRolesAll: "See all {n} in posted pay ranges",
  moreRolesMap: "Show {company}'s zones",
  moreRolesEvery: "See every zone",
  wrong: "Was this wrong?",
  reportedLabel: "Reported by people: ",
  reportedOne: "1 was told {zone}",
  reportedMany: "{n} were told {zone}",
  reportedSpan: " ({span}).",
  reportedDiffers: " This differs from the published list.",
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  basisLabel: "Zone follows: ",
  basis: { home: "where you live", work: "where you work", yours: "your location (home or office not said)", none: "not stated", officehome: "the office, or where you live if remote" },
  wrongSubject: "Zone report: {company}, {place}",
  wrongBody: "PayZoneMap shows: {zone} at {company} for {place}.\n\nThe zone I was given:\n\nWho told me (recruiter, offer letter, job posting link):\n\nWhen:\n\nRemote, hybrid or in the office:\n\nPage: {url}\n\n(No need to include your name or pay.)",
  bandWord: { top: "Top", middle: "Middle", bottom: "Bottom" },
  mapAll: "All companies (typical zone)",
  typical: ["Usually a top zone", "Usually a middle zone", "Usually a bottom zone"],
  typicalWhat: "Top zone at {t}, middle at {m}, bottom at {b} of the {n} companies that list it.",
  typicalNone: "None yet. Companies with one US range still cover it.",
  mapCountyAll: "{county}, {st}: {place}. {typical}: top at {t}, middle at {m}, bottom at {b} of {n} companies.",
  likely: "Most companies that list it put it in their {band} zone ({k} of {n}).",
  bandLower: { top: "top", middle: "middle", bottom: "bottom" },
  notListed: "Not listed",
  ordinal: ["Highest", "2nd", "3rd", "4th", "5th", "6th"],
  ordinalEnd: ["th", "st", "nd", "rd"], // 7th, 21st, 22nd, 23rd
  checked: "Checked {date}",
  published: "Published: {when}",
  nextHeading: "Before you trust a zone",
  next: [
    "Ask the recruiter which zone your address is in. Some companies draw zones by county.",
    "Near the edge of a metro? Ask which side of the line you're on. Block says places about 50 miles out may be in a different zone.",
    "Zones change. Each row shows when we last checked.",
    "Some companies set your zone by where you live, others by where you work. Each row says which. Live in one zone and work in another? Ask which counts."
  ],
  worldHeading: "Why only the US?",
  world: [
    "A company can only pay you in a country where it can legally employ you, through its own company there or an employer of record.",
    "Each country has its own payroll tax, benefits and labor law, so pay is set country by country.",
    "US sanctions bar or restrict hiring in some places, such as Cuba, Iran, North Korea and Crimea.",
    "Inside the US too, some companies only hire remote staff in states where they're registered. If you're remote, check your state is on the list."
  ],
  worldLink: "See the current list",
  payHeading: "Posted pay ranges for {place}",
  payHeadingCo: "Posted pay ranges at {company} for {place}",
  payHeadingAll: "Posted pay ranges in every zone",
  payHeadingAllCo: "Posted pay ranges at {company}, every zone",
  payIntroAll: "Ranges from each company's own postings, read {date}.",
  payHourly: "{range} an hour",
  payAmt: "Pay you have or want",
  payStays: "Stays on this device.",
  roleLabel: "Job title",
  rolePh: "Product manager",
  payAmtPh: "150k, or 25 an hour",
  payAmtBad: "Enter a number, like 150k or 25.",
  // Where a pay amount falls (17 Dec). Each line is [none, one, more].
  payFallHeading: "Where {amt} falls",
  payFallHeadingCo: "Where {amt} falls at {company}",
  payFallSub: "{what}. {covers}.",
  payFallNearSub: "within {n} miles of {place} or remote",
  payFallSince: "posted since {date}",
  payFallAnyTitle: "Every job title",
  payFallLines: {
    above: ["No postings start above it", "{p} starts above it", "{p} start above it"],
    include: ["No postings include it", "{p} includes it", "{p} include it"],
    below: ["No postings top out below it", "{p} tops out below it", "{p} top out below it"]
  },
  payFallCosLast: "{c}, plus {n} last seen",
  payFallPlusLast: "Plus {n} last seen",
  payFallLast: "{n} last seen",
  payFallShow: "Show these",
  payFallShowing: "Showing below",
  payFallNew: "These are ranges for new hires, at companies that post pay.",
  payFallNear: "Only jobs near {place} or remote ({n})",
  payFallFar: "Show every company's range here",
  payFallFarAll: "Show jobs everywhere",
  payFallFarCo: "Show every {company} posting",
  payFallFew: ["Only 1 posting matches, so treat it as an example.", "Only {n} postings match, so treat them as examples."],
  payFallSilent: ["1 more doesn't say what its range covers, so it isn't compared.", "{n} more don't say what the range covers, so they aren't compared."],
  payFallOther: ["1 more lists on-target or bonus-included pay, so it isn't compared.", "{n} more list on-target or bonus-included pay, so they aren't compared."],
  payFallHourly: ["1 more lists an hourly rate, so it isn't compared.", "{n} more list an hourly rate, so they aren't compared."],
  payFallYearly: ["1 more lists a yearly salary, so it isn't compared.", "{n} more list a yearly salary, so they aren't compared."],
  payFallRead: "We read that as {amt}.",
  // Ranges a company changed (17 Dec).
  payWas: "Was {range}, last read {date}",
  payWasCount: ["We saw this posting's range change since {date}", "We saw the range change on {n} of these {p} postings since {date}"],
  payWasNote: "{kinds}. Changes we can't confirm aren't counted.",
  payWasKinds: ["{n} raised", "{n} lowered", "{n} moved both ways"],
  payWasAll: "Show all",
  // A page to print for the pay talk (17 Dec).
  sheetOpen: "Make a page to print",
  sheetBack: "Back",
  sheetPrint: "Print or save as PDF",
  sheetShowAmt: "Show my pay amount on the page",
  sheetHeading: "Posted pay: {what}",
  sheetHeadingCo: "Posted pay at {company}: {what}",
  sheetAllUS: "All US locations",
  sheetRead: "Postings read {date}.",
  sheetReadSpan: "Postings read {from} to {to}.",
  sheetReadLast: "No current postings match, so these are ranges last seen on the dates shown.",
  sheetWho: "{p} at {c}",
  // Each is [none, one, more].
  sheetLines: {
    above: ["No postings start above {amt}", "{who} starts above {amt}", "{who} start above {amt}"],
    include: ["No postings include it", "{who} includes it", "{who} include it"],
    below: ["No postings top out below it", "{who} tops out below it", "{who} top out below it"]
  },
  sheetList: { above: "Start above, closest first, one per company", include: "Include it, highest first, one per company", below: "Top out below it, highest first, one per company" },
  sheetListCo: { above: "Start above, closest first", include: "Include it, highest first", below: "Top out below it, highest first" },
  sheetListPlain: "Posted ranges, highest first, one per company",
  sheetListPlainCo: "Posted ranges, highest first",
  // Each is [one found, more found].
  sheetShown: ["{n} of 1 company listed.", "{n} of {total} companies listed."],
  sheetShownCo: ["{n} of 1 posting listed.", "{n} of {total} postings listed."],
  sheetEmpty: "Nothing is left on the page. Back returns to your search.",
  sheetPosted: "{title}, posted {date}",
  sheetLast: "{title}, last seen {date}",
  sheetPostedOn: "Posted {date}",
  sheetLastOn: "Last seen {date}",
  sheetRemove: "Remove",
  sheetRemoveName: "Remove {name}",
  sheetMore: "Show 10 more",
  sheetFoot: "Ranges from each company's own job postings, for new hires. Not every company posts pay. From payzonemap.com.",
  payShorter: "A shorter job title may find more.",
  payLevelNone: "{n} with no level stated left out.",
  payN: { posting: ["{n} posting", "{n} postings"], last: ["{n} last-seen posting", "{n} last-seen postings"], company: ["{n} company", "{n} companies"], range: ["{n} range", "{n} ranges"] },
  payByRole: "The ones showing, by role type: {list}.",
  payWhere: "Show ranges for",
  payWhereHere: "{place}",
  payWhereAll: "Every zone",
  payIntro: "Ranges from each company's own postings, read {date}.",
  // 3 Dec: each company's newest read is used (Workday is read on another day,
  // and a company that comes back empty keeps its last read for two weeks).
  payIntroSpan: "Ranges from each company's own postings, read between {from} and {to}.",
  // 17 Dec: not "have closed". Most last-seen postings are at companies whose job
  // board blocks reads (28,905 of 30,908 on 15 Dec), and those may well be open.
  payIntroLast: "Postings marked Last seen weren't in their company's newest read; each shows the day it was last read.",
  payRole: "Role type",
  payLevel: "Level",
  payCovers: "What the range covers",
  payAny: "Any",
  paySince: "Posted",
  paySinceAny: "Any time",
  paySinceOpt: "Since {date}",
  paySinceNoDate: "{n} with no posted date left out.",
  // Work type and distance (1 Dec). Work type is the posting's own words: the board's
  // remote/hybrid/on-site field where it has one, or the location or title ("Remote US",
  // "San Francisco (Hybrid)"). Distance runs from the chosen place to each town the
  // posting lists, center to center; a metro counts from its first-named city.
  payWork: "Work type",
  payWorkNames: { "Remote": "Remote", "Hybrid": "Hybrid", "On-site": "On-site" },
  payWorkNone: "{n} with no work type stated left out.",
  payDist: "Distance",
  // Canada (3 Dec). Ranges stay in Canadian dollars, never converted or mixed with US rows.
  payCountry: "Country",
  payCountries: { us: "United States", ca: "Canada" },
  payProv: "Province",
  payProvAny: "Any province",
  payProvNone: "{n} that name no province left out.",
  payCaWhere: "Canada",
  payCad: "{range} CAD",
  payHeadingCa: "Posted pay ranges in Canada",
  payHeadingCaCo: "Posted pay ranges at {company} in Canada",
  provNames: { AB: "Alberta", BC: "British Columbia", MB: "Manitoba", NB: "New Brunswick", NL: "Newfoundland and Labrador",
    NS: "Nova Scotia", NT: "Northwest Territories", NU: "Nunavut", ON: "Ontario", PE: "Prince Edward Island",
    QC: "Quebec", SK: "Saskatchewan", YT: "Yukon" },
  payDistAny: "Any distance",
  payDistOpt: "Within {n} miles of {place}",
  payDistNoPlace: "Pick a town or city first",
  payDistNone: "{n} whose town we couldn't read left out.",
  payNoLevel: "Level not stated",
  payCount: "{p} at {c}.",
  payCountLast: "{p} at {c}, plus {n} last seen.",
  payCountOnlyLast: "No current postings match; {n} last seen.",
  payNone: "No current postings match.",
  payClear: "Clear filters",
  payMore: "Show more",
  pthJob: "Job",
  pthLevel: "Level",
  pthRange: "Range for your zone",
  pthCovers: "What it covers",
  payAnyZone: "same in every location",
  payFromTitle: "matched from the title word \u201c{word}\u201d",
  payFromRange: "from the range label \u201c{word}\u201d",
  payCoverageCo: "At {company}, read {date}: {shown} of {read} current US postings show a range we can match to a zone; {ranged} list a range at all.",
  payCoverageSummary: "How complete this is, by company",
  payCoverageLine: "{company}: {shown} of {read} current US postings shown ({ranged} list a range)",
  payCoverageLineDated: "{company}, read {date}: {shown} of {read} current US postings shown ({ranged} list a range)",
  payBlockedCo: "{company}'s job board stopped allowing automated reads, so their postings aren't shown. Last read {date}.",
  payBlockedLine: "{company}: not shown, their job board stopped allowing automated reads (last read {date})",
  payBlockedLast: "{company}'s job board stopped allowing automated reads, so these are the ranges from its last read, {date}.",
  payBlockedLastNone: "{company}'s job board stopped allowing automated reads, and none of the ranges from its last read, {date}, match.",
  payBlockedLineLast: "{company}: their job board stopped allowing automated reads; ranges shown from their last read, {date}",
  // 500 since 26 Nov (was 150). Boards that come as one list are read whole.
  payCoverageNote: "Postings without a range we can match to a zone aren't shown. We read up to 500 postings per company each week, or the whole board where it comes as one list.",
  payWrongSubject: "Pay range report: {company}, {title}",
  payWrongBody: "PayZoneMap shows: {title} at {company}\nLevel: {level}\nRange: {range} ({zone})\nCovers: {covers}\nPosting: {url}\n\nWhat's wrong (the level, the range, or what it covers):\n\nPage: {page}\n\n(No need to include your name or pay.)",
  coversHeading: "What a pay range covers",
  covers: [
    "Base pay: salary only. Bonus, commission, equity and benefits come on top, if offered.",
    "Base plus bonus target: includes a target bonus, so the salary part is lower than shown.",
    "On-target earnings: base plus commission at full quota, common in sales.",
    "Total compensation: base plus bonus, and often equity, in one number.",
    "Each range says what it covers, and different kinds are never mixed. Compare like with like. If a posting doesn't say, it's marked \u201cNot stated\u201d."
  ],
  payAlso: "Also offered: {what}",
  payAlsoWords: { equity: "equity", bonus: "bonus" },
  payPosted: "Posted {date}",
  payLastSeen: "Last seen {date}",
  payMoreFilters: "More filters",
  payMoreFiltersN: "More filters ({n} set)",
  levelNames: { IC1: "IC1 entry", IC2: "IC2 mid", IC3: "IC3 senior", IC4: "IC4 staff", IC5: "IC5 senior staff", IC6: "IC6 principal", IC7: "IC7 distinguished", M1: "M1 manager", M2: "M2 senior manager", M3: "M3 director", M4: "M4 senior director", M5: "M5 VP", M6: "M6 SVP", M7: "M7 C-level" },
  aboutHeading: "Where this comes from",
  termsLink: "Terms, privacy and credits",
  storyLink: "The story behind PayZoneMap",
  contact: "Zone out of date, or want your company's corrected? Email ",
  contactEmail: "hello@payzonemap.com",
  about: [
    "Zones come from each company's own careers page, linked in its row. Listed cities are matched to their metro area.",
    "Prices: Bureau of Economic Analysis Regional Price Parities, {year}, all items and housing. 100 is the US average.",
    "Cost bands are our rough grouping of that index: under 97 lower, 97 to 103 near average, 103 to 110 higher, 110 or more very high.",
    "{bay}",
    "A metro that crosses state lines counts in the first state in its name.",
    "Counties are colored by metro, using the Census Bureau's July 2023 metro definitions. County shapes: Census Bureau via us-atlas."
  ]
};
const t = (k, vars = {}) => STR[k].replace(/\{(\w+)\}/g, (_, v) => vars[v] ?? "");

const metroByCode = Object.fromEntries(DATA.metros.map(m => [m.code, m]));
const stateByAbbr = Object.fromEntries(DATA.states.map(s => [s.st, s]));
const PLACES = [
  ...DATA.metros.map(m => ({ id: "m" + m.code, label: `${m.name}, ${m.states.join("-")}`, kind: "metro", metro: m })),
  ...DATA.states.map(s => ({ id: "st-" + s.st, label: t("elsewhere", { state: s.name }), kind: "state", state: s }))
];
const placeById = Object.fromEntries(PLACES.map(p => [p.id, p]));

function pct(v) {
  const d = Math.round((v - 100) * 10) / 10;
  if (d === 0) return t("even");
  return d > 0 ? t("above", { n: d.toFixed(1) }) : t("below", { n: Math.abs(d).toFixed(1) });
}
function band(v) { return STR.bands[v < 97 ? 0 : v < 103 ? 1 : v < 110 ? 2 : 3]; }

// The site ships answers, not rules: the private build works out each
// place's zone at each company and the page only looks it up.
// answers[placeId][companyIndex] = [zoneIndex or -1, whyText, labelText or -1]
// 18 Dec: a company whose zones are drawn by county (the federal General Schedule)
// also ships each county's zone (DATA.countyAnswers). With a county known, from a
// town or county pick or a county on the map, that is the answer. A metro or state
// whose counties differ has no one answer: "depends" asks for a town or county.
function zoneFor(co, place, county) {
  const ci = DATA.companies.list.indexOf(co), by = (DATA.countyAnswers || {})[ci], c = county || (place && place.county);
  if (by && c) {
    const zi = c in by.counties ? by.counties[c] : c.slice(0, 2) in by.states ? by.states[c.slice(0, 2)] : by.rest;
    const name = place && place.county === c ? place.countyName : "";
    return { zone: co.zones[zi], why: name ? by.why[zi === by.rest ? 1 : 0].replace("{county}", name) : "", note: (by.notes || {})[c] };
  }
  const a = DATA.answers[place.answerId || place.id][ci];
  return { zone: a[0] < 0 ? null : co.zones[a[0]], why: DATA.text[a[1]], label: a[2] < 0 ? undefined : DATA.text[a[2]], depends: !!by && a[0] < 0 };
}
// "Highest", "2nd" ... "6th" are in the catalogue; a scale of 58 needs the rest.
function nth(pos) {
  const n = pos + 1, tens = n % 100, ones = n % 10;
  return STR.ordinal[pos] || n + STR.ordinalEnd[tens > 10 && tens < 14 || ones > 3 ? 0 : ones];
}
// A row of rungs reads up to about this many zones; past it the rank is in words only.
const LADDER_MAX = 20;
let zonesOpenFor = null; // the company whose long zone list someone opened

function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

// "?" hints (2 Dec, asked for: less text on the page). A longer note sits behind a
// small button: it opens on hover where there is a mouse, and on tap, click or
// Enter everywhere (hover alone would leave phones and keyboards out). The note
// is the button's description, so a screen reader hears it on focus.
function setTip(id, text) {
  const box = document.getElementById(id);
  box.hidden = !text;
  if (!box.firstChild) {
    const b = el("button", "tip-btn", "?"); b.type = "button";
    const note = el("span", "tip-text"); note.id = id + "-text";
    b.setAttribute("aria-label", t("tipLabel")); b.setAttribute("aria-expanded", "false");
    b.setAttribute("aria-describedby", note.id);
    b.addEventListener("click", e => { e.stopPropagation(); openTip(box, b.getAttribute("aria-expanded") !== "true"); });
    box.addEventListener("mouseenter", () => fitTip(box));
    box.append(b, note);
  }
  box.lastChild.textContent = text || "";
}
function openTip(box, open) {
  for (const b of document.querySelectorAll('.tip-btn[aria-expanded="true"]')) b.setAttribute("aria-expanded", "false");
  if (open) { box.firstChild.setAttribute("aria-expanded", "true"); fitTip(box); }
}
// Keeps the note on screen: a ? near the right edge would push it past the window.
function fitTip(box) {
  const note = box.lastChild; note.style.left = "";
  requestAnimationFrame(() => {
    const r = note.getBoundingClientRect(), over = r.right - (document.documentElement.clientWidth - 8);
    if (r.width && over > 0) note.style.left = -over + "px";
  });
}
document.addEventListener("click", () => openTip(null, false));
document.addEventListener("keydown", e => { if (e.key === "Escape") openTip(null, false); });

// isExample: true for the opening example, "last" for the place remembered from the
// last visit (15 Dec), false for a place picked now or opened from a link.
function render(place, isExample) {
  const flag = document.getElementById("example-flag");
  flag.hidden = !isExample;
  flag.textContent = isExample === "last" ? t("lastPlace") : t("example");
  // 15 Dec: the zone table now comes before the place card, so its heading names the place.
  document.getElementById("table-heading").textContent = isExample === true
    ? t("tableHeadingExample", { place: place.label }) : t("tableHeadingPlace", { place: place.label });
  document.getElementById("place-kind").textContent = place.county
    ? (place.kind === "metro" ? t("kindInMetro", { county: place.countyName, metro: place.metro.name }) : t("kindOutside", { county: place.countyName }))
    : (place.kind === "metro" ? t("kindMetro") : t("kindState"));
  document.getElementById("place-name").textContent = place.label;
  const all = place.kind === "metro" ? place.metro.all : place.state.all;
  document.getElementById("fact-all").textContent = pct(all);
  setTip("fact-all-tip", place.kind === "metro"
    ? t("allWhat", { year: DATA.year }) : t("allWhatState", { state: place.state.name, year: DATA.year }));
  const hb = document.getElementById("fact-housing-box");
  hb.hidden = place.kind !== "metro";
  if (place.kind === "metro") document.getElementById("fact-housing").textContent = pct(place.metro.housing);
  document.getElementById("fact-band").textContent = band(all);
  const cs = DATA.consensus[place.answerId || place.id];
  document.getElementById("fact-typical").textContent = cs[3] ? STR.typical[typicalIdx(cs)] : STR.typicalNone;
  document.getElementById("fact-typical-what").textContent = cs[3] ? t("typicalShort", { n: cs[3] }) : "";
  setTip("fact-typical-tip", cs[3] ? t("typicalWhat", { n: cs[3], t: cs[0], m: cs[1], b: cs[2] }) : "");

  const rows = document.getElementById("rows");
  rows.replaceChildren();
  // 3 Dec (Randi: "too much info in the table ... too much repeated data"):
  // a row shows the company, its zone and ladder, the match and whether the
  // zone follows home or work, and the source with its Checked date. The rest
  // was the same words on most rows (722 "No zones published", 794
  // "Published: in job postings (Nov 2026)", a note per one-range company
  // saying it posts one range) and moved into a details row that the company
  // name opens: where the zone sits on the scale, the company's own words on
  // location, notes, published date, reports and "Was this wrong?". 4 Dec:
  // also the company's zone list and its postings in the place's zone
  // (fillMore, below).
  let n = 0;
  const T = tableItems(place);
  for (const { co, z } of T.rows) {
    const tr = document.createElement("tr");
    const more = el("tr", "more"), moreId = "more-" + n++;
    more.id = moreId; more.hidden = true;
    const btn = el("button", "co-btn", co.name);
    btn.type = "button";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", moreId);
    // The zone list and postings are filled on first open: built for every row
    // up front, the postings lookup would go over 65,855 ranges per company.
    const zBox = el("div", "more-zones"), rBox = el("div", "more-roles");
    let filled = false;
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      if (open && !filled) filled = fillMore(co, place, z, zBox, rBox);
      btn.setAttribute("aria-expanded", String(open));
      more.hidden = !open;
    });
    const tdC = el("td", "co");
    tdC.append(btn);
    tr.append(tdC);

    const tdZ = document.createElement("td");
    const detail = [];
    if (z.zone && (co.one_range || co.city_zones || co.zones.length === 1)) {
      // One zone and no "all other places" (27 Nov: Tubi's high cost labor markets,
      // Revolution Medicines' Redwood City) isn't a scale; it read "Highest of 1 zones".
      tdZ.append(el("div", "zone", z.zone));
      if (!co.one_range) detail.push(el("p", "", t(co.city_zones ? "cityRank" : "onlyZoneRank")));
    } else if (z.zone) {
      const pos = co.zones.indexOf(z.zone);
      tdZ.append(el("div", "zone", z.label || z.zone));
      if (co.zones.length <= LADDER_MAX) {
        const lad = el("div", "ladder"); lad.setAttribute("aria-hidden", "true");
        co.zones.forEach((_, i) => lad.append(el("span", i === pos ? "on" : "")));
        tdZ.append(lad);
      } else tdZ.append(el("div", "sub", t("rankShort", { pos: nth(pos), count: co.zones.length })));
      const bw = STR.bandWord[bandOf(pos, co.zones.length)];
      detail.push(el("p", "", t("rank", { band: bw, pos: nth(pos), count: co.zones.length })));
    } else if (z.depends) {
      // 18 Dec: zones drawn by county, and this place's counties differ.
      tdZ.append(el("div", "zone unknown", t("dependsCounty")), el("div", "sub", t("dependsCountyHow")));
    } else {
      tdZ.append(el("div", "zone unknown", t("notListed")));
      // Randi, 23 Nov: if 5 or more companies that list this place mostly
      // agree, that's a good bet for one that doesn't. Shown with its count.
      const lk = likelyBand(place);
      if (lk) detail.push(el("p", "", t("likely", { band: STR.bandLower[lk.band], k: lk.k, n: lk.n })));
    }
    tr.append(tdZ);
    detail.push(zBox, rBox);

    const tdW = el("td", "why");
    tdW.append(el("div", "", z.why));
    if (z.note) tdW.append(el("div", "sub", z.note));
    // Randi, 23 Nov: it matters whether the zone follows where you live or
    // the office you'd commute to. Only the company's own wording is shown,
    // in the details row.
    tdW.append(el("div", "basis", co.one_range ? (co.basis_quote ? t("oneRangeBasis") : t("oneRangeNoLoc")) : t("basisLabel") + STR.basis[co.basis]));
    tr.append(tdW);
    if (co.basis_quote) detail.push(el("p", "", "\u201c" + co.basis_quote.replace(/\.$/, "") + "\u201d"));
    if (co.notes) detail.push(el("p", "note", co.notes));

    const tdS = el("td", "src");
    const a = el("a", "", hostOf(co));
    a.href = co.source; a.target = "_blank"; a.rel = "noopener";
    tdS.append(a, el("span", "date", t("checked", { date: co.checked })));
    tr.append(tdS);
    detail.push(el("p", "note", t("published", { when: co.published })));

    // Randi, 23 Nov: "was this wrong" so people can tell us the zone they
    // were actually given. First version is a pre-filled email; reports are
    // read by a person and never change a zone on their own.
    // Reports are their own layer (decided 24 Nov): counted, dated, and
    // never mixed into the published zone above them.
    const rp = ((DATA.reports || {})[place.answerId || place.id] || {})[DATA.companies.list.indexOf(co)];
    if (rp) {
      const parts = Object.entries(rp.z).sort((a, b) => b[1] - a[1]).map(([zi, n]) =>
        t(n === 1 ? "reportedOne" : "reportedMany", { n, zone: co.zones[+zi] }));
      const mon = ym => STR.months[+ym.slice(5) - 1] + " " + ym.slice(0, 4);
      const span = rp.from === rp.to ? mon(rp.from) : mon(rp.from) + " to " + mon(rp.to);
      const differs = Object.keys(rp.z).some(zi => co.zones[+zi] !== z.zone);
      const box = el("div", "reported");
      box.append(el("strong", "", t("reportedLabel")), parts.join(", ") + t("reportedSpan", { span }) + (differs ? t("reportedDiffers") : ""));
      detail.push(box);
    }
    const wrong = el("a", "wrong", t("wrong"));
    wrong.href = "mailto:" + t("contactEmail") + "?subject=" + encodeURIComponent(t("wrongSubject", { company: co.name, place: place.label }))
      + "&body=" + encodeURIComponent(t("wrongBody", { company: co.name, place: place.label,
        zone: z.zone ? (z.label || z.zone) : t(z.depends ? "dependsCounty" : "notListed"), url: location.origin + location.pathname + "#" + (place.hashId || place.id) }));
    detail.push(wrong);
    const tdM = el("td");
    tdM.colSpan = 4;
    tdM.append(...detail);
    more.append(tdM);
    rows.append(tr, more);
  }
  // 16 Dec: what's past the first 25, and the folded groups, each a line with its
  // button on the right. A button's click redraws the table and puts focus on the
  // first row it brought in, since the button itself is gone.
  const line = (text, label, onClick, firstNew) => {
    const tr = el("tr", "fold"), td = el("td"); td.colSpan = 4;
    const b = el("button", "linkbtn", label); b.type = "button";
    b.addEventListener("click", () => {
      onClick(); renderTable(place, shownKind);
      const btns = document.querySelectorAll("#rows .co-btn");
      (btns[firstNew] || btns[0] || document.getElementById("table-heading")).focus();
    });
    const pA = el("p", "actions"); pA.append(b);
    if (text) td.append(el("p", "", text));
    td.append(pA); tr.append(td); rows.append(tr);
  };
  if (T.more) line("", t("tableShowAll", { n: T.total }), () => { tableAll[T.kind] = true; }, n);
  // The not-listed rows join after every zone answer, so all of them show.
  if (T.notListed) line(t("tableFoldNot", { n: T.notListed, place: place.label }), t("tableShowThem"), () => { tableNotListed = true; tableAll[T.kind] = true; }, T.answers);
  if (T.oneRange) line(t("tableFoldOne", { n: T.oneRange }), t("tableShowThem"), () => { document.getElementById("table-kind").value = "3"; }, 0);
  // 19 Dec: rows keep their table roles when a phone lays them out stacked.
  for (const tr of rows.children) { tr.setAttribute("role", "row"); for (const td of tr.children) td.setAttribute("role", "cell"); }
}

// Details row, filled when it first opens (4 Dec, Randi: click the company
// name "to see more info and maybe roles its offers if any in my payzone").
// The zone list is the company panel's list, with the place's own zone
// marked in words; a one-range company has one zone, so it has no list. The
// postings are the pay section's for this place (the same zone test), up to
// five, newest posted first, each with what its range covers; the rest are
// one click away in the pay section. A Not listed place has no zone to
// match, so it gets no postings line. Returns false until pay.json is in.
const MORE_ROLES = 5;
let payByCo = null;
function fillMore(co, place, z, zBox, rBox) {
  const ci = DATA.companies.list.indexOf(co), zl = DATA.zoneLists[ci];
  zBox.replaceChildren(); rBox.replaceChildren();
  // 15 Dec: not when this company is the one picked; its panel above shows the same list.
  // 18 Dec: nor a scale too long to scan (58 pay areas); the company's own view has it.
  if (!co.one_range && co.zones.length > 1 && co.zones.length <= LADDER_MAX && co !== selectedCompany) {
    const ul = el("ul", "zonelist");
    co.zones.forEach((zn, i) => {
      const li = el("li"), parts = [...zl.zones[i].metros, ...zl.zones[i].states];
      if (zl.zones[i].rest) parts.push(t("companyRest"));
      const nm = el("span", "zname", zn);
      if (zn === z.zone) { li.className = "yours"; nm.append(" (" + t("moreYours") + ")"); }
      li.append(nm);
      if (parts.length) li.append(el("span", "zplaces", parts.join(" \u00b7 ")));
      ul.append(li);
    });
    if (zl.unlisted) { const li = el("li"); li.append(el("span", "zplaces", t("companyUnlisted", { text: zl.unlisted }))); ul.append(li); }
    zBox.append(el("p", "more-head", t("moreZones")), ul);
  }
  // 15 Dec (UX review): the company's own view (its panel and the map in its zones)
  // was reachable only by company search, a link, or "See all" with more than five
  // postings. A button on the right of every details row, not for the one picked.
  if (co !== selectedCompany) {
    const b = el("button", "linkbtn", t("moreRolesMap", { company: co.name })); b.type = "button";
    // Focus goes to the panel's heading (the button itself is rebuilt away), which also
    // scrolls it into view, so keyboard and screen-reader users land where the page went.
    b.addEventListener("click", () => { chooseCompany(co); document.getElementById("company-name").focus(); });
    const p = el("p", "actions"); p.append(b); zBox.append(p);
  }
  zBox.hidden = !zBox.firstChild;
  rBox.hidden = true;
  if (!PAY) return false;
  if (!z.zone) return true;
  if (!payByCo) {
    payByCo = new Map();
    for (const r of PAY.rows) { if (!payByCo.has(r[0])) payByCo.set(r[0], []); payByCo.get(r[0]).push(r); }
  }
  const zi = co.zones.indexOf(z.zone);
  // A posting can have two ranges for one zone (760 do: base and on-target,
  // say). One line per posting, its ranges side by side, each with what it covers.
  const byPost = new Map();
  for (const r of payByCo.get(ci) || []) {
    if (r[2] !== -1 && r[2] !== zi) continue;
    if (!byPost.has(r[1])) byPost.set(r[1], []);
    byPost.get(r[1]).push(r);
  }
  // 14 Dec: last-seen postings after the current ones.
  const posts = [...byPost.keys()].sort((a, b) => (PAY.postings[a][9] ? 1 : 0) - (PAY.postings[b][9] ? 1 : 0)
    || (PAY.postings[b][4] || "").localeCompare(PAY.postings[a][4] || "") || a - b);
  const cv = PAY.coverage[String(ci)], gone = (PAY.blocked || {})[String(ci)];
  if (!posts.length) {
    if (gone) {
      const hasLast = (payByCo.get(ci) || []).some(r => PAY.postings[r[1]][9]);
      rBox.append(el("p", "note", t(hasLast ? "moreRolesBlockedNone" : "moreRolesBlocked", { date: gone }))); rBox.hidden = false; return true;
    }
    if (!cv) return true;
    rBox.append(el("p", "note", t("moreRolesNone", { date: cv[3] || PAY.snapshot })));
    // 15 Dec: a way forward, the company's ranges in every zone.
    if ((payByCo.get(ci) || []).length) {
      const b = el("button", "linkbtn", t("moreRolesEvery")); b.type = "button";
      b.addEventListener("click", () => {
        payWhereTouched = true; payEls.where.value = "all"; payEls.country.value = "us";
        chooseCompany(co);
        document.getElementById("pay-heading").focus();
      });
      const p = el("p", "actions"); p.append(b); rBox.append(p);
    }
  } else {
    const ul = el("ul", "more-list");
    for (const pi of posts.slice(0, MORE_ROLES)) {
      const post = PAY.postings[pi], li = el("li"), a = el(post[3] ? "a" : "span", "", post[0]);
      if (post[3]) { a.href = post[3]; a.target = "_blank"; a.rel = "noopener"; }
      const ranges = byPost.get(pi).map(r => payAmount(r[3], r[4]) + " " + PAY.covers[r[5]].toLowerCase()).join("; ");
      li.append(a, " \u00b7 " + ranges + (post[9] ? " \u00b7 " + t("payLastSeen", { date: post[9] }) : post[4] ? " \u00b7 " + t("payPosted", { date: post[4] }) : ""));
      ul.append(li);
    }
    if (gone) rBox.append(el("p", "note", t("moreRolesBlockedLast", { date: gone })));
    rBox.append(el("p", "more-head", t("moreRoles")), ul);
    if (posts.length > MORE_ROLES) {
      const b = el("button", "linkbtn", t("moreRolesAll", { n: posts.length })); b.type = "button";
      b.addEventListener("click", () => {
        payWhereTouched = true; payEls.where.value = "here"; payEls.country.value = "us";
        chooseCompany(co);
        document.getElementById("pay-heading").focus();
      });
      const p = el("p", "actions"); p.append(b); rBox.append(p);
    }
  }
  rBox.hidden = false;
  return true;
}

// Zone table sorting and filters (3 Dec, Randi: "sort/filter the table of
// 'your zone at each company'"). The first version had headings that sorted
// and Published and Checked as their own columns; she preferred the dates
// under Source as before and one compact bar: Sort by (company name, your
// zone, source site, newest published, newest checked) and Kind. It started
// on company name A to Z (until then the table was in the order companies
// were added); since 16 Dec it opens on Your zone (see tableItems). Your zone sorts top of the scale first: one-range, city and
// single-zone companies after the scales, Not listed last. "No date shown"
// sorts last by published date.
const hostOf = co => new URL(co.source).hostname.replace(/^www\./, "");
const kindOf = co => co.one_range ? 3 : co.city_zones ? 2 : 1;
function zoneRank(co, z) {
  if (!z.zone) return 3;
  if (co.one_range || co.city_zones || co.zones.length === 1) return 2;
  return co.zones.indexOf(z.zone) / (co.zones.length - 1);
}
const byName = (a, b) => a.co.name.localeCompare(b.co.name, undefined, { sensitivity: "base" });
const TABLE_SORTS = [
  byName,
  (a, b) => a.rank - b.rank,
  (a, b) => hostOf(a.co).localeCompare(hostOf(b.co)),
  (a, b) => (b.co.pub_sort || "").localeCompare(a.co.pub_sort || ""),
  (a, b) => b.co.checked.localeCompare(a.co.checked),
];
// 16 Dec (zone table first, design 2026-12-16-zone-table-cap-design.md): the table
// listed all 828 companies above the map, 721 of them saying "One US range". Rows are
// now the companies that give this place a zone, 25 at first, then "Show all"; zone
// companies that don't list it and one-range companies fold into a line each. Kind =
// One US range lists those as the rows. Both open states reset on a new place.
const TABLE_FIRST = 25;
// tableAll is per Kind (review, 16 Dec): showing all one-range companies doesn't
// undo "Show all" for the zone answers, or the other way round.
let tableAll = {}, tableNotListed = false, tablePlace = null;
function tableItems(place) {
  if (place !== tablePlace) { tablePlace = place; tableAll = {}; tableNotListed = false; }
  const sortBy = +document.getElementById("table-sort").value || 0;
  const kind = +document.getElementById("table-kind").value || 0;
  const all = (selectedCompany ? [selectedCompany] : DATA.companies.list).map(co => {
    const z = zoneFor(co, place);
    return { co, z, rank: zoneRank(co, z) };
  });
  const shown = selectedCompany ? all : all.filter(i => !kind || kindOf(i.co) === kind);
  shown.sort((a, b) => TABLE_SORTS[sortBy](a, b) || byName(a, b));
  document.getElementById("table-filters").hidden = !!selectedCompany;
  // The count says how many rows are drawn (16 Dec review), so Show all changes it too.
  const counted = rows => { document.getElementById("table-count").textContent = t("tableCount", { n: rows.length, total: all.length }); return rows; };
  if (selectedCompany) return { rows: counted(shown), more: 0, total: shown.length, answers: shown.length, notListed: 0, oneRange: 0, kind };
  const one = shown.filter(i => i.co.one_range);
  const answers = kind === 3 ? one : shown.filter(i => !i.co.one_range && (i.z.zone || i.z.depends));
  const notListed = kind === 3 ? [] : shown.filter(i => !i.co.one_range && !i.z.zone && !i.z.depends);
  const lead = tableNotListed ? answers.concat(notListed) : answers;
  return {
    rows: counted(tableAll[kind] ? lead : lead.slice(0, TABLE_FIRST)), kind,
    more: tableAll[kind] || lead.length <= TABLE_FIRST ? 0 : lead.length - TABLE_FIRST, total: lead.length, answers: answers.length,
    notListed: tableNotListed ? 0 : notListed.length,
    oneRange: kind === 3 ? 0 : one.length,
  };
}

// Static text
// Placeholders (24 Nov): the hint lines under each box read as too wordy. Hover
// was the first idea, but phones have no hover, so each box shows a short
// example instead; the label stays above it, and the no-match and bad-number
// messages still say what to do when it matters.
for (const [id, key] of [["place-input","placePh"],["company-input","companyPh"],["role-input","rolePh"],["amt-input","payAmtPh"]])
  document.getElementById(id).placeholder = t(key);
for (const [id, key] of [["title","title"],["place-label","placeLabel"],["company-label","companyLabel"],["company-clear","companyClear"],["role-label","roleLabel"],["amt-label","payAmt"],["amt-stays","payStays"],["pay-where-label","payWhere"],["pay-role-label","payRole"],["pay-level-label","payLevel"],["pay-covers-label","payCovers"],["pay-since-label","paySince"],["pay-work-label","payWork"],["pay-dist-label","payDist"],["pay-country-label","payCountry"],["pay-prov-label","payProv"],["pth-job","pthJob"],["pth-grade","pthGrade"],["pth-scale-range","pthRange"],["pth-level","pthLevel"],["pth-range","pthRange"],["pth-covers","pthCovers"],
  ["fact-all-what","allShort"],["fact-housing-what","housingShort"],["fact-band-what","bandShort"],
  ["th-co","thCo"],["th-zone","thZone"],["th-why","thWhy"],["th-src","thSrc"],["next-heading","nextHeading"],["terms-link","termsLink"],["story-link","storyLink"],["about-heading","aboutHeading"],
  ["map-flat","mapFlat"],["map-3d","map3d"],["map3d-left","map3dTurnLeft"],["map3d-right","map3dTurnRight"],["map3d-in","map3dZoomIn"],["map3d-out","map3dZoomOut"],["map3d-reset","map3dReset"]]) {
  document.getElementById(id).textContent = t(key);
}
setTip("intro-tip", t("lede"));
for (const [id, key] of [["table-sort", "tableSort"], ["table-kind", "tableKind"]]) {
  document.getElementById(id + "-label").textContent = t(key);
  const sel = document.getElementById(id);
  STR[key + "Opts"].forEach((s, i) => sel.append(new Option(s, i)));
  // 16 Dec: the table opens sorted by your zone (top of each scale first).
  if (id === "table-sort") sel.value = "1";
  sel.addEventListener("change", () => { if (shownPlace) renderTable(shownPlace, shownKind); });
}
setTip("fact-housing-tip", t("housingWhat"));
setTip("fact-band-tip", t("bandWhat"));
{
  const c = document.getElementById("contact");
  const mail = el("a", "", t("contactEmail")); mail.href = "mailto:" + t("contactEmail");
  c.append(t("contact"), mail, ".");
}
document.getElementById("covers-heading").textContent = t("coversHeading");
document.getElementById("covers-list").append(...STR.covers.map(s => el("li", "", s)));
document.getElementById("world-heading").textContent = t("worldHeading");
document.getElementById("world-list").append(...STR.world.map((s, i) => {
  const li = el("li", "", s);
  if (i === 2) {
    const a = el("a", "", t("worldLink")); a.href = "https://ofac.treasury.gov/sanctions-programs-and-country-information";
    a.target = "_blank"; a.rel = "noopener"; li.append(" ", a, ".");
  }
  return li;
}));
document.getElementById("next-list").append(...STR.next.map(s => el("li", "", s)));
document.getElementById("about-list").append(...STR.about.map(s =>
  el("li", "", s.replace("{year}", DATA.year).replace("{bay}", DATA.companies.bayNote))));

// Search box (combobox pattern: arrows move, Enter picks, Escape closes)
const input = document.getElementById("place-input");
const list = document.getElementById("place-options");
let matches = [], active = -1;
// Towns and counties load from towns.json after the page shows. Each one
// resolves to its county, and the county to its metro or "Elsewhere in" its
// state, so a town anywhere gets an answer (added for Lakeport, CA, which is
// in no metro).
const KEYS = new Map();
let TOWNS = [];
const countyById = {};
function keyOf(p) { let k = KEYS.get(p); if (!k) { k = norm(p.name || p.label); KEYS.set(p, k); } return k; }
const countyAt = {};
function countyPlace(fips, name, townName, at) {
  const base = placeForCounty(fips);
  if (!base) return null;
  const st = (stateByFips[fips.slice(0, 2)] || {}).st;
  return { ...base, answerId: base.id, hashId: "c" + fips, county: fips, countyName: name + ", " + st,
           name: townName || name, label: (townName || name) + ", " + st, town: !!townName,
           at: at || countyAt[fips] || null };
}
fetch("towns.json?v=cedb7cce58").then(r => r.json()).then(lines => {
  // "name|ST|countyFips|c|lat|lon"; c only on counties, lat and lon (since 1 Dec, for the
  // distance filter) blank when the Census has no center point.
  const atOf = (lat, lon) => lat ? [+lat, +lon] : null;
  for (const line of lines) {
    const [name, st, fips, isCounty, lat, lon] = line.split("|");
    if (isCounty) { countyById[fips] = name; countyAt[fips] = atOf(lat, lon); }
  }
  for (const line of lines) {
    const [name, st, fips, isCounty, lat, lon] = line.split("|");
    const p = countyPlace(fips, countyById[fips] || fips, isCounty ? null : name, atOf(lat, lon));
    if (p) TOWNS.push(p);
  }
  if (location.hash.startsWith("#c")) fromHash();
  else if (shownKind === true && !input.value.trim() && document.activeElement !== input) {
    // Same rule as at start-up: the example is still showing (no place from a link).
    const last = placeFromId(lastPlaceId());
    if (last) { input.value = last.label; render(last, "last"); }
  }
  if (input.value.trim() && document.activeElement === input) { matches = search(input.value); showOptions(); }
}).catch(() => { /* metro and state search still works */ });
function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[.]/g, ""); }
function search(q) {
  const n = norm(q.trim());
  if (!n) return [];
  const scored = [];
  const score = (p, k, bump) => {
    let s = -1;
    if (k === n) s = 0;
    else if (k.startsWith(n)) s = 1;
    else if (k.split(/[-,\s]+/).some(w => w.startsWith(n))) s = 2;
    else if (n.length > 2 && k.includes(n)) s = 3;
    if (s >= 0) scored.push([s + bump, p]);
  };
  // Metros first: "nashville" should offer the Nashville metro before the
  // small towns named Nashville in other states.
  for (const p of PLACES) score(p, keyOf(p), p.kind === "state" ? 0.6 : -1.2);
  for (const p of TOWNS) score(p, keyOf(p), p.town ? 0 : 0.4);
  return scored.sort((a, b) => a[0] - b[0] || a[1].label.localeCompare(b[1].label)).slice(0, 12).map(x => x[1]);
}
function showOptions() {
  list.replaceChildren();
  if (!input.value.trim()) { list.hidden = true; input.setAttribute("aria-expanded", "false"); return; }
  if (!matches.length) {
    const li = el("li", "", t("noMatch", { q: input.value.trim() })); li.setAttribute("aria-disabled", "true");
    list.append(li);
  }
  matches.forEach((p, i) => {
    const li = el("li"); li.id = "opt-" + i; li.setAttribute("role", "option");
    li.setAttribute("aria-selected", i === active ? "true" : "false");
    li.append(el("span", "", p.label), el("span", "kind", p.county ? (p.town ? t("optTown") : t("optCounty")) : p.kind === "metro" ? t("optMetro") : t("optState")));
    li.addEventListener("mousedown", e => { e.preventDefault(); choose(p); });
    list.append(li);
  });
  list.hidden = false; input.setAttribute("aria-expanded", "true");
  if (active >= 0) input.setAttribute("aria-activedescendant", "opt-" + active); else input.removeAttribute("aria-activedescendant");
}
function choose(p) {
  input.value = p.label; matches = []; active = -1;
  list.hidden = true; input.setAttribute("aria-expanded", "false");
  render(p, false); rememberPlace(p);
  writeHash();
  ring(document.querySelector("section.place:not(.company-panel)"));
}

// ---- Map ----
// Each county takes the zone of its metro; counties outside the listed metros
// are looked up as "Elsewhere in {state}". Zone colours run dark (highest pay)
// to light; with fewer than four zones the ramp spreads out evenly.
const stateByFips = Object.fromEntries(DATA.states.map(s => [s.fips, s]));
const SVGNS = "http://www.w3.org/2000/svg";
let selectedCompany = null;
const mapCap = document.getElementById("map-caption");
let counties = [], youPath = null, currentPlace = null;
function placeForCounty(id) {
  const code = DATA.countyMetro[id];
  return code ? placeById["m" + code] : placeById["st-" + (stateByFips[id.slice(0, 2)] || {}).st];
}
function bandOf(i, n) { return i === 0 ? "top" : i === n - 1 ? "bottom" : "middle"; }
// Average position across listing companies, 0 = their top zone, 100 = bottom.
function typicalIdx(cs) { return cs[4] < 34 ? 0 : cs[4] < 67 ? 1 : 2; }
function likelyBand(place) {
  const cs = DATA.consensus[place.answerId || place.id];
  if (!cs || cs[3] < 5) return null;
  const counts = { top: cs[0], middle: cs[1], bottom: cs[2] };
  const [band, k] = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  return k * 2 > cs[3] ? { band, k, n: cs[3] } : null;
}
const TYPICAL_COLORS = ["var(--z0)", "var(--z1)", "var(--z3)"];
const isAll = () => !selectedCompany;
function zoneColor(co, zone) {
  if (!zone) return "var(--znone)";
  if (co.one_range || co.city_zones) return "var(--z2)";
  const n = co.zones.length, i = co.zones.indexOf(zone);
  // 18 Dec: on a long scale the last zone is "everywhere else" and holds most of the
  // map, so it has the lightest colour to itself and the named zones share the others.
  if (n > LADDER_MAX) return `var(--z${i === n - 1 ? 3 : Math.round(i * 2 / (n - 2))})`;
  return `var(--z${n === 1 ? 0 : Math.round(i * 3 / (n - 1))})`;
}
function paintMap() {
  document.getElementById("map-showing").textContent = selectedCompany ? t("mapShowing", { company: selectedCompany.name }) : t("mapShowingAll");
  const leg = document.getElementById("legend");
  leg.replaceChildren();
  let items;
  if (isAll()) {
    for (const c of counties) {
      const cs = c.place && DATA.consensus[c.place.id];
      c.zone = null;
      c.el.setAttribute("fill", cs && cs[3] ? TYPICAL_COLORS[typicalIdx(cs)] : "var(--znone)");
    }
    items = STR.typical.map((name, i) => [name, TYPICAL_COLORS[i]]);
  } else {
    const co = selectedCompany;
    const byCounty = (DATA.countyAnswers || {})[DATA.companies.list.indexOf(co)];
    for (const c of counties) {
      // Kept on the county for the 3D heights (23 Dec).
      c.zone = byCounty ? zoneFor(co, c.place, c.id).zone : c.place ? zoneFor(co, c.place).zone : null;
      c.el.setAttribute("fill", zoneColor(co, c.zone));
    }
    items = co.zones.map(z => [z, zoneColor(co, z)]);
    // A long scale's legend names its colours, not all 58 zones: three bands and the last zone.
    // 23 Dec: a company with a range per city has one colour for every city, so the bands
    // came out empty and read "Zones NaN to NaN of 59" (Amazon, U.S. Bank). Its legend says
    // what that colour means instead.
    if (co.zones.length > LADDER_MAX && co.city_zones) items = [[t("cityRank"), zoneColor(co, co.zones[0])]];
    else if (co.zones.length > LADDER_MAX) {
      const n = co.zones.length, last = co.zones[n - 1];
      items = [0, 1, 2].map(k => {
        const mine = co.zones.map((z, i) => i).filter(i => i < n - 1 && zoneColor(co, co.zones[i]) === `var(--z${k})`);
        return [t("legendBand", { from: mine[0] + 1, to: mine[mine.length - 1] + 1, count: n }), `var(--z${k})`];
      }).concat([[last, zoneColor(co, last)]]);
    }
    if (!co.default && !byCounty) items.push([t("notListed"), "var(--znone)"]);
  }
  for (const [name, col] of items) {
    const li = el("li"); const sw = el("span", "swatch"); sw.style.background = col;
    li.append(sw, el("span", "", name)); leg.append(li);
  }
  // No standing "tap or hover" line (cut 2 Dec); the caption fills when a county is picked.
  mapCap.textContent = "";
  if (map3dOn && map3d) paint3d();
}
function outlinePlace(place) {
  currentPlace = place;
  if (!youPath || !window.topojson || !MAPTOPO) return;
  // 15 Dec: no outline while the opening example shows (place is null then); on a
  // first visit the outlined Denver read as "this is you" before anything was typed.
  if (!place) { youPath.setAttribute("d", ""); youGeoms = []; outline3d(); return; }
  const geoms = MAPTOPO.objects.counties.geometries.filter(g =>
    place.county ? g.id === place.county : placeForCounty(g.id) === place);
  youPath.setAttribute("d", geoms.length ? pathOf(topojson.merge(MAPTOPO, geoms)) : "");
  youGeoms = geoms;
  outline3d();
}
function pathOf(geom) {
  const polys = geom.type === "Polygon" ? [geom.coordinates] : geom.type === "MultiPolygon" ? geom.coordinates : [];
  return polys.map(p => p.map(r => "M" + r.map(([x, y]) => x.toFixed(1) + "," + y.toFixed(1)).join("L") + "Z").join("")).join("");
}
function meshPath(lines) {
  return lines.coordinates.map(l => "M" + l.map(([x, y]) => x.toFixed(1) + "," + y.toFixed(1)).join("L")).join("");
}
let MAPTOPO = null;
async function initMap() {
  const box = document.getElementById("mapbox");
  document.getElementById("map-loading").textContent = t("mapLoading");

  try {
    if (!window.topojson) throw new Error("topojson-client missing");
    MAPTOPO = await (await fetch("counties.json?v=d907231047")).json();
  } catch (e) {
    document.getElementById("map-loading").textContent = t("mapFailed");
    return;
  }
  const svg = document.createElementNS(SVGNS, "svg");
  svg.setAttribute("viewBox", "0 0 975 610");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", t("mapHeading"));
  for (const f of topojson.feature(MAPTOPO, MAPTOPO.objects.counties).features) {
    const p = document.createElementNS(SVGNS, "path");
    p.setAttribute("d", pathOf(f.geometry)); p.setAttribute("class", "county");
    const st = stateByFips[f.id.slice(0, 2)];
    const c = { el: p, id: f.id, name: f.properties.name, st: st ? st.st : "", place: placeForCounty(f.id) };
    const show = () => {
      if (isAll()) {
        const cs = c.place && DATA.consensus[c.place.id];
        if (cs && cs[3]) {
          mapCap.textContent = t("mapCountyAll", { county: c.name, st: c.st, place: c.place.label,
            typical: STR.typical[typicalIdx(cs)], t: cs[0], m: cs[1], b: cs[2], n: cs[3] });
        }
        return;
      }
      const co = selectedCompany;
      const z = (DATA.countyAnswers || {})[DATA.companies.list.indexOf(co)] ? zoneFor(co, c.place, c.id) : c.place ? zoneFor(co, c.place) : { zone: null };
      mapCap.textContent = t("mapCounty", { county: c.name, st: c.st, place: c.place ? c.place.label : c.st,
        zone: z.zone ? (z.label || z.zone) : t("mapNotListed"), company: co.name });
    };
    // Kept on the county so the 3D map's hover and click are these same two (23 Dec).
    c.show = show;
    c.pick = () => {
      show();
      const cp = countyPlace(c.id, countyById[c.id] || c.name);
      if (cp) {
        input.value = cp.label; render(cp, false); rememberPlace(cp); writeHash();
        // 15 Dec: the zone table (the answer) sits above the map now; bring it into view.
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.querySelector(".table-section").scrollIntoView({ block: "start", behavior: still ? "auto" : "smooth" });
      }
    };
    p.addEventListener("mouseenter", c.show);
    p.addEventListener("click", c.pick);
    counties.push(c); svg.append(p);
  }
  const states = document.createElementNS(SVGNS, "path");
  states.setAttribute("class", "states");
  states.setAttribute("d", meshPath(topojson.mesh(MAPTOPO, MAPTOPO.objects.states, (a, b) => a !== b)));
  youPath = document.createElementNS(SVGNS, "path"); youPath.setAttribute("class", "you");
  svg.append(states, youPath);
  box.replaceChildren(svg);
  paintMap();
  if (currentPlace) outlinePlace(currentPlace);
  mapSwitch.hidden = !WEBGL2;
}

// ---- The map in 3D (23 Dec; docs/superpowers/specs/2026-12-23-map-3d-design.md) ----
// Counties raised by zone, drawn by map3d.js with three.js, loaded the first time 3D
// is pressed. Every colour and height is decided here, from the same zones and typical
// positions the flat map is coloured by; map3d.js only draws them.
const WEBGL2 = (() => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch (e) { return false; } })();
const mapSwitch = document.getElementById("map-switch"), flatBtn = document.getElementById("map-flat"), btn3d = document.getElementById("map-3d");
const box3d = document.getElementById("mapbox3d"), tools3d = document.getElementById("map3d-tools");
mapSwitch.setAttribute("aria-label", t("mapView"));
let map3d = null, map3dOn = false, map3dLoad = null, youGeoms = [];
const countyIndex = new Map();
// Top zone 1, each zone below one step lower, by its place in the company's list. One
// range, a range per city or a single zone is one even height. No company: the typical
// position (0 top, 100 bottom). null is a thin flat slab: not listed, or no answer.
// The lowest zone stands at LOWEST, above the slab, so it isn't taken for "Not
// listed" (branch review, 23 Dec: at 0 the two differed by colour only).
const LOWEST = 0.1;
function blockHeight(co, zone, cs) {
  if (!co) return cs && cs[3] ? LOWEST + (1 - LOWEST) * (1 - cs[4] / 100) : null;
  if (!zone) return null;
  if (co.one_range || co.city_zones || co.zones.length === 1) return 0.5;
  return LOWEST + (1 - LOWEST) * (1 - co.zones.indexOf(zone) / (co.zones.length - 1));
}
function paint3d() {
  const root = getComputedStyle(document.documentElement), co = selectedCompany;
  const colour = f => f.startsWith("var(") ? root.getPropertyValue(f.slice(4, -1)).trim() : f;
  map3d.restyle(counties.map(c => ({ color: colour(c.el.getAttribute("fill")),
    height: blockHeight(co, c.zone, !co && c.place && DATA.consensus[c.place.id]) })));
  map3d.label(co ? t("map3dLabel", { company: co.name }) : t("map3dLabelAll"));
}
function outline3d() {
  if (!map3dOn || !map3d) return;
  if (!countyIndex.size) counties.forEach((c, i) => countyIndex.set(c.id, i));
  const merged = youGeoms.length ? topojson.merge(MAPTOPO, youGeoms) : null;
  const rings = !merged ? [] : merged.type === "Polygon" ? merged.coordinates : merged.coordinates.flat(1);
  map3d.outline(rings, youGeoms.map(g => countyIndex.get(g.id)), getComputedStyle(youPath).stroke);
}
function setView(on) {
  map3dOn = on;
  flatBtn.setAttribute("aria-pressed", String(!on));
  btn3d.setAttribute("aria-pressed", String(on));
  document.getElementById("mapbox").hidden = on;
  box3d.hidden = !on;
  tools3d.hidden = !(on && map3d);
  mapCap.textContent = "";
  if (map3d) { if (on) map3d.resume(); else map3d.pause(); }
}
// One load and one build however often 3D is pressed while it builds (branch review,
// 23 Dec: 3D, Flat, 3D in that time built it twice and never let the first go).
function load3d() {
  if (!map3dLoad) {
    map3dLoad = import("./map3d.js?v=3d2954ffea").then(async mod => {
      // Let "Building the 3D map" show before the build holds the page for a moment.
      await new Promise(r => requestAnimationFrame(() => setTimeout(r)));
      const feats = topojson.feature(MAPTOPO, MAPTOPO.objects.counties).features.map(f => ({
        polys: !f.geometry ? [] : f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates }));
      map3d = mod.mount(box3d, feats, { hover: i => counties[i].show(), pick: i => counties[i].pick() });
      if (!map3dOn) map3d.pause();
    }).catch(e => { map3dLoad = null; throw e; });
  }
  return map3dLoad;
}
flatBtn.addEventListener("click", () => setView(false));
btn3d.addEventListener("click", async () => {
  if (map3dOn) return;
  setView(true);
  if (!map3d) {
    if (!map3dLoad) box3d.replaceChildren(el("p", "maploading", t("map3dBuilding")));
    try {
      await load3d();
    } catch (e) {
      if (map3dOn) { setView(false); mapCap.textContent = t("map3dFailed"); }
      return;
    }
  }
  // From the company and place as they are now, which may have changed while it built.
  if (map3dOn) { tools3d.hidden = false; paint3d(); outline3d(); }
});
document.getElementById("map3d-left").addEventListener("click", () => map3d.turn(-30));
document.getElementById("map3d-right").addEventListener("click", () => map3d.turn(30));
document.getElementById("map3d-in").addEventListener("click", () => map3d.zoom(0.8));
document.getElementById("map3d-out").addEventListener("click", () => map3d.zoom(1.25));
document.getElementById("map3d-reset").addEventListener("click", () => map3d.reset());
// The colours are CSS ones, which change with light and dark.
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { if (map3dOn && map3d) { paint3d(); outline3d(); } });

const renderTable = render;
// shownKind keeps render()'s second argument as given (true, "last" or false), so a
// re-render keeps the "Your last place" flag; shownExample is the yes/no form.
let shownPlace = null, shownExample = true, shownKind = true;
render = (place, isExample) => {
  shownPlace = place; shownExample = isExample === true; shownKind = isExample; renderTable(place, isExample); outlinePlace(isExample === true ? null : place); renderPay();
};
// 15 Dec (UX review): remember a place the visitor picks (search box or map) for the
// next plain visit. Only its id, only in this browser; storage can be off or full,
// which must not stop the page. A link they open isn't a pick, so it doesn't replace it.
function rememberPlace(p) { try { localStorage.setItem(LAST_PLACE_KEY, p.hashId || p.id); } catch (e) {} }
// ---- Pay ranges by role and level (24 Nov) ----
// Built from current postings at companies whose range labels we can match
// to their zones. The company's own words come first; our IC/M level sits
// beside it, marked as matched. Ranges that cover different things (base,
// bonus included, on-target earnings) are labelled and never combined.
let PAY = null, payShown = 50, payWhereTouched = false;
// Role search (24 Nov, Randi): "Every zone" lets a role be looked up without
// picking a place first. It starts on "Every zone" until a place is chosen.
const FALL = ["above", "include", "below"], NEAR_MILES = 50, FEW = 10;
let payTyping; // the short wait after a key press in the title or amount box
let payFall = null, payFallFor = ""; // the line someone opened, for this question; null opens the first that has postings
const payEls = { where: document.getElementById("pay-where"), role: document.getElementById("pay-role"), level: document.getElementById("pay-level"),
  covers: document.getElementById("pay-covers"), since: document.getElementById("pay-since"), work: document.getElementById("pay-work"),
  dist: document.getElementById("pay-dist"), // 15 Dec (UX review): title and amount are the top bar's boxes; the pay
  // section's own copies, kept in step with them until now, are gone.
  q: document.getElementById("role-input"), amt: document.getElementById("amt-input"),
  country: document.getElementById("pay-country"), prov: document.getElementById("pay-prov") };
// Pay search (24 Nov, Randi): enter a number, see postings whose range includes
// it. Ranges are matched only against ranges that cover the same kind of pay:
// with "Any" chosen, it switches to base pay and says so. Counts, no averages.
// 17 Dec: it also shows the postings whose range starts above the number, or tops
// out below it. Showing only those that include it hid the ones that say a pay is
// low (Boston, senior product manager, $140,000: 42 shown, 96 hidden).
let payCoversAuto = false;
// Top search (24 Nov). The role and pay search lived only in the pay section,
// below the map, where a first visit never scrolled. Since 15 Dec the top
// fields are the pay section's title and amount filters (its own copies,
// kept in step both ways until then, are gone).
function payAmountOf(s) {
  s = (s || "").toLowerCase().replace(/[$,\s]/g, "");
  const hr = /(\/h(ou)?r|perhour|anhour|hourly|\/h)$/.test(s);
  s = s.replace(/(\/h(ou)?r|perhour|anhour|hourly|\/h)$/, "");
  const m = s.match(/^(\d+(?:\.\d+)?)(k|m)?$/);
  if (!m) return null;
  const v = parseFloat(m[1]) * (m[2] === "k" ? 1e3 : m[2] === "m" ? 1e6 : 1);
  return hr && v >= 1000 ? null : v;
}
fetch("pay.json?v=20329175cd").then(r => r.ok ? r.json() : null).then(p => {
  if (!p) return;
  PAY = p;
  payEls.role.append(new Option(t("payAny"), ""), ...p.families.map((f, i) => new Option(f, String(i))));
  payEls.level.append(new Option(t("payAny"), ""), ...p.levels.map(l => new Option(STR.levelNames[l] || l, l)), new Option(t("payNoLevel"), "none"));
  payEls.covers.append(new Option(t("payAny"), ""), ...p.covers.map((c, i) => new Option(c, String(i))));
  // Posted since (1 Dec): counted back from the day the postings were read, not
  // from today, and shown as a date so nobody has to work out which week is meant.
  const back = d => new Date(Date.parse(p.snapshot + "T00:00:00Z") - d * 864e5).toISOString().slice(0, 10);
  payEls.since.append(new Option(t("paySinceAny"), ""), ...[7, 30, 90].map(d => new Option(t("paySinceOpt", { date: back(d) }), back(d))));
  payEls.work.append(new Option(t("payAny"), ""), ...Object.entries(STR.payWorkNames).map(([v, name]) => new Option(name, v)));
  payEls.dist.append(new Option("", ""), ...[25, 50, 100].map(n => new Option("", String(n))));
  payEls.where.append(new Option("", "here"), new Option(t("payWhereAll"), "all"));
  if (p.ca && p.ca.rows.length) {
    payEls.country.append(...Object.entries(STR.payCountries).map(([v, name]) => new Option(name, v)));
    const provs = [...new Set(p.ca.rows.flatMap(r => r[2]))].sort((a, b) => STR.provNames[a].localeCompare(STR.provNames[b]));
    payEls.prov.append(new Option(t("payProvAny"), ""), ...provs.map(c => new Option(STR.provNames[c], c)));
    document.getElementById("pay-country-box").hidden = false;
    // How many Canadian ranges each posting has: the range's own label shows only
    // when there's more than one (Tier 1 and Tier 2), so two rows can be told apart.
    for (const r of p.ca.rows) caPer.set(r[1], (caPer.get(r[1]) || 0) + 1);
  }
  payEls.where.value = shownExample ? "all" : "here";
  for (const [i, w] of Object.entries(p.was || {})) wasOf.set(p.rows[i], w);
  for (const [i, w] of Object.entries((p.ca || {}).was || {})) wasOf.set(p.ca.rows[i], w);
  const showList = which => {
    payFall = which; payShown = 50; renderPay();
    // The list sits below the filters, out of sight on a phone, so go to it.
    const box = document.getElementById("pay-list");
    box.focus({ preventScroll: true }); box.scrollIntoView({ block: "start" });
  };
  document.getElementById("pay-was-show").addEventListener("click", () => {
    if (!wasCloses) return showList("was");
    payFall = null; payShown = 50; renderPay();
  });
  for (const f of FALL) {
    const li = el("li"), text = el("div"), btn = el("button", "linkbtn");
    btn.type = "button"; btn.id = "pay-fall-" + f; text.id = btn.id + "-text";
    btn.setAttribute("aria-describedby", text.id);
    btn.addEventListener("click", () => showList(f));
    li.append(text, btn); document.getElementById("pay-fall-lines").append(li);
  }
  // Typing waits for a short pause (17 Dec): with no title, each redraw goes through
  // every posting and took up to a third of a second.
  for (const e of Object.values(payEls)) e.addEventListener("input", () => {
    payShown = 50; payWhereTouched ||= e === payEls.where;
    clearTimeout(payTyping);
    const draw = () => { renderPay(); ring(document.getElementById("pay-section")); };
    if (e === payEls.q || e === payEls.amt) payTyping = setTimeout(draw, 150); else draw();
  });
  renderPay();
}).catch(() => {});
const money = n => "$" + Math.round(n).toLocaleString("en-US");
const nOf = (what, n) => STR.payN[what][n === 1 ? 0 : 1].replace("{n}", n.toLocaleString("en-US"));
// Hourly jobs (customer experience, SDRs, interns) post an hourly rate. A range
// under $1,000 is hourly and says so; it used to read as "$21 - $25" beside salaries.
const hourly = mx => mx < 1000;
const cents = n => "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
// cad (3 Dec): Canadian rows say CAD after the figures, before "an hour".
const payAmount = (mn, mx, cad) => {
  const range = hourly(mx) ? cents(mn) + " \u2013 " + cents(mx) : money(mn) + " \u2013 " + money(mx), r = cad ? t("payCad", { range }) : range;
  return hourly(mx) ? t("payHourly", { range: r }) : r;
};
const caPer = new Map();
const caWhere = r => {
  const place = r[2].length ? r[2].map(c => STR.provNames[c]).join(", ") : t("payCaWhere"), lab = r[8] >= 0 ? PAY.ca.labels[r[8]] : "";
  return place + (caPer.get(r[1]) > 1 && lab && lab.toLowerCase() !== place.toLowerCase() ? " \u00b7 " + lab : "");
};
// 1 Dec: "it doesnt look like anything is changing unless you scroll down." Until
// then a role or pay amount typed at the top gave one count line and a "See the
// postings" button, and the postings sat below the map and the full company table.
// Now, while either box has text, the postings section moves up under the fields
// (in the page itself, not with CSS order, so keyboard order matches what is seen),
// and goes back below the company table when both are empty.
const payHome = document.createComment("pay-section");
document.getElementById("pay-section").before(payHome);
function payPlace(up) {
  const sec = document.getElementById("pay-section"), top = document.getElementById("company-panel");
  // Not while someone is in the section's own filters: the first version moved it
  // then, and the box being typed in jumped away from under them. It catches up
  // on the next change made from the top.
  if (up === (sec.previousElementSibling === top) || sec.contains(document.activeElement)) return;
  if (up) top.after(sec); else payHome.after(sec);
}
const ringTimers = new Map();
function ring(e) {
  if (!e || e.hidden) return;
  e.classList.add("changed"); clearTimeout(ringTimers.get(e));
  ringTimers.set(e, setTimeout(() => e.classList.remove("changed"), 1400));
}
// Where distance is measured from: a town's or county's center point, or a metro's
// first-named city ("Boston" for Boston-Cambridge-Newton). A state has none.
function originOf(place) {
  if (!place) return null;
  if (place.at) return { at: place.at, label: place.label };
  const m = place.metro;
  return m && m.at ? { at: m.at, label: m.from + ", " + m.states[0] } : null;
}
function miles(a, b) {
  const r = Math.PI / 180, dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) ** 2;
  return 3958.8 * 2 * Math.asin(Math.sqrt(h));
}
// One spoken summary once typing pauses, not every redraw of the three lines.
let sayTimer;
function sayFall(text) {
  const box = document.getElementById("pay-fall-say");
  clearTimeout(sayTimer);
  sayTimer = setTimeout(() => { if (box.textContent !== text) box.textContent = text; }, 700);
}
// The range a row had at its oldest read, when the company has changed it since:
// [bottom, top, the last day it was read]. Keyed by the row itself.
const wasOf = new Map();
let wasCloses = false; // the button reads "Show all": its list is open, with no pay lines to go back to
// 0 raised (neither end went down), 1 lowered, 2 one end each way.
const wasKind = (r, w) => r[3] >= w[0] && r[4] >= w[1] ? 0 : r[3] <= w[0] && r[4] <= w[1] ? 1 : 2;
// 18 Dec: a company that publishes a pay scale (the federal General Schedule) shows
// that scale for the place's zone where postings would be: each grade from its first
// step to its last. A published scale, not postings, so nothing here is counted,
// compared with a pay amount or put on the page to print.
function renderScale(co, scale) {
  const id = x => document.getElementById(x), z = shownExample ? { zone: null } : zoneFor(co, shownPlace);
  // Straight after the zone table: the area, then what it pays.
  const sec = id("pay-section"), table = document.querySelector(".table-section");
  if (sec.previousElementSibling !== table) table.after(sec);
  id("pay-heading").textContent = t("scaleHeading", { scale: scale.name, year: scale.year });
  id("pay-scale-intro").textContent = z.zone ? t("scaleIntro", { zone: z.zone }) + (z.note ? " " + z.note : "") : t(z.depends ? "scaleNeedCounty" : "scaleNeedPlace");
  id("pay-scale-table").hidden = !z.zone;
  id("pay-scale-notes").hidden = !z.zone;
  id("pay-scale-rows").replaceChildren(...(z.zone ? scale.zones[co.zones.indexOf(z.zone)].map(([lo, hi], i) => {
    const tr = el("tr"), tdR = el("td");
    tdR.append(el("div", "amt", payAmount(lo, hi, false)));
    if (hi >= scale.cap) tdR.append(el("div", "sub", t("scaleCapped", { cap: money(scale.cap) })));
    const th = el("th", "co", scale.grade.replace("{n}", scale.grades[i])); th.scope = "row";
    tr.append(th, tdR);
    return tr;
  }) : []));
  id("pay-scale-notes").replaceChildren(...scale.notes.map(n => el("li", "", n)));
  id("pay-print-box").hidden = true;
  paySheet = null;
}
function renderPay() {
  const sec = document.getElementById("pay-section");
  if (!PAY || !shownPlace) { sec.hidden = true; return; }
  sec.hidden = false;
  const scale = selectedCompany && (DATA.payScales || {})[DATA.companies.list.indexOf(selectedCompany)];
  sec.classList.toggle("scale-on", !!scale);
  document.getElementById("pay-scale").hidden = !scale;
  if (scale) return renderScale(selectedCompany, scale);
  // Back where postings go, if a pay scale had moved the section up.
  if (sec.previousElementSibling === document.querySelector(".table-section")) payHome.after(sec);
  const pid = shownPlace.answerId || shownPlace.id, ans = DATA.answers[pid];
  const coIdx = selectedCompany ? DATA.companies.list.indexOf(selectedCompany) : -1;
  // Until someone picks a Location themselves, it follows the place: every zone
  // for the opening example, the place's zone once they choose one.
  if (!payWhereTouched) payEls.where.value = shownExample ? "all" : "here";
  payEls.where.options[0].text = t("payWhereHere", { place: shownPlace.label });
  const ca = payEls.country.value === "ca";
  document.getElementById("pay-where-box").hidden = ca;
  document.getElementById("pay-dist-box").hidden = ca;
  document.getElementById("pay-prov-box").hidden = !ca;
  const all = payEls.where.value === "all";
  document.getElementById("pay-heading").textContent = ca
    ? (selectedCompany ? t("payHeadingCaCo", { company: selectedCompany.name }) : t("payHeadingCa"))
    : all
    ? (selectedCompany ? t("payHeadingAllCo", { company: selectedCompany.name }) : t("payHeadingAll"))
    : selectedCompany ? t("payHeadingCo", { company: selectedCompany.name, place: shownPlace.label }) : t("payHeading", { place: shownPlace.label });
  document.getElementById("pay-intro").textContent = PAY.oldest && PAY.oldest !== PAY.snapshot
    ? t("payIntroSpan", { from: PAY.oldest, to: PAY.snapshot })
    : t(all || ca ? "payIntroAll" : "payIntro", { date: PAY.snapshot });
  // 14 Dec: the dates above are current reads; last-seen rows carry older dates.
  if (PAY.lastSeen) document.getElementById("pay-intro").textContent += " " + t("payIntroLast");
  const amtRaw = payEls.amt.value.trim(), amt = amtRaw ? payAmountOf(amtRaw) : null;
  document.getElementById("amt-stays").hidden = !amtRaw;
  if (amt !== null && payEls.covers.value === "") { payEls.covers.value = "0"; payCoversAuto = true; }
  if (!amtRaw && payCoversAuto) { payEls.covers.value = ""; payCoversAuto = false; }
  if (payEls.covers.value !== "0") payCoversAuto = payCoversAuto && payEls.covers.value === "0";
  const origin = originOf(shownPlace);
  payEls.dist.disabled = !origin;
  if (!origin) payEls.dist.value = "";
  // 15 Dec: the More filters button counts the filters behind it that are set (a
  // pay amount sets "What it covers" to base pay, and that counts too). Counted after
  // the distance reset above, so a filter that no longer applies isn't counted.
  const moreSet = [payEls.covers, payEls.since, payEls.work, payEls.dist].filter(e => e.value !== "" && !e.closest("[hidden]")).length;
  document.getElementById("pay-more-summary").textContent = moreSet ? t("payMoreFiltersN", { n: moreSet }) : t("payMoreFilters");
  payEls.dist.options[0].text = origin ? t("payDistAny") : t("payDistNoPlace");
  for (const o of [...payEls.dist.options].slice(1)) o.text = origin ? t("payDistOpt", { n: o.value, place: origin.label }) : "";
  const role = payEls.role.value, level = payEls.level.value, cov = payEls.covers.value, q = norm(payEls.q.value.trim()), since = payEls.since.value;
  const work = payEls.work.value, dist = ca ? 0 : +payEls.dist.value, prov = ca ? payEls.prov.value : "";
  const noDate = new Set(), noWork = new Set(), noPlace = new Set(), noProv = new Set(), near = new Map();
  // A remote posting passes any distance: where it lists a town, that's often only the
  // company's office or the state it hires in.
  const within = (post, d) => post[7] === "Remote" || post[8].some(i => miles(origin.at, PAY.places[i]) <= d);
  const nearEnough = (pi, post) => {
    if (!near.has(pi)) near.set(pi, within(post, dist));
    return near.get(pi);
  };
  // Postings left out because their pay is another kind (or doesn't say which), or
  // the level isn't stated. 3 in PAY.covers is "Not stated".
  const offSilent = new Set(), offCovers = new Set(), offUnit = new Set(), noLevel = new Set();
  // Canadian rows (3 Dec) have provinces where US rows have a zone: no zone or
  // distance test; a province picked keeps rows naming it, and a remote posting that
  // names no province, as a remote posting passes any distance.
  const hits = (ca ? PAY.ca.rows : PAY.rows).filter(r => {
    const [ci, pi, zi, , , covers, lvlR] = r, post = PAY.postings[pi];
    if (coIdx >= 0 && ci !== coIdx) return false;
    if (!ca && !all && zi !== -1 && ans[ci][0] !== zi) return false;
    if (!ca && !all && zi === -1 && ans[ci][0] < 0) return false;
    if (role !== "" && String(post[1]) !== role) return false;
    if (cov !== "" && String(covers) !== cov && !(amt !== null && payCoversAuto)) return false;
    const lv = lvlR || post[2];
    if (q && !norm(post[0]).includes(q)) return false;
    if (level === "none" ? !!lv : (level !== "" && lv && lv !== level)) return false;
    const other = cov !== "" && String(covers) !== cov ? (covers === 3 ? offSilent : offCovers)
      : amt !== null && hourly(amt) !== hourly(r[4]) ? offUnit : null;
    const bare = level !== "" && level !== "none" && !lv;
    if (bare && other) return false; // out for two reasons, so not counted as either
    const off = other || (bare ? noLevel : null);
    if (since && !post[4]) { if (!off) noDate.add(pi); return false; }
    if (since && post[4] < since) return false;
    if (work && !post[7]) { if (!off) noWork.add(pi); return false; }
    if (work && post[7] !== work) return false;
    if (dist && post[7] !== "Remote" && !post[8].length) { if (!off) noPlace.add(pi); return false; }
    if (dist && !nearEnough(pi, post)) return false;
    if (prov && !zi.length && post[7] !== "Remote") { if (!off) noProv.add(pi); return false; }
    if (prov && zi.length && !zi.includes(prov)) return false;
    // Counted last, so what's said to be left out is only what matches otherwise.
    if (off) { if (!post[9]) off.add(pi); return false; }
    return true;
  });
  // Every zone: keep each posting's zones together, highest-paid posting first.
  // 14 Dec: last-seen rows (postings not in the newest read, PAY.postings[pi][9] is the day) come
  // after the current ones, each group in the order it had before.
  const lastOf = r => PAY.postings[r[1]][9] ? 1 : 0;
  // 17 Dec: which line each posting is on. Any range that includes the amount wins,
  // then any that starts above it, so a posting is on one line only.
  const fallOfRow = r => amt < r[3] ? 0 : amt <= r[4] ? 1 : 2, RANK = [1, 0, 2], fallOf = new Map();
  if (amt !== null) for (const r of hits) {
    const f = fallOfRow(r), was = fallOf.get(r[1]);
    if (was === undefined || RANK[f] < RANK[was]) fallOf.set(r[1], f);
  }
  if (all && !ca) {
    const top = new Map();
    for (const r of hits) top.set(r[1], Math.max(top.get(r[1]) || 0, r[4]));
    hits.sort((a, b) => lastOf(a) - lastOf(b) || top.get(b[1]) - top.get(a[1]) || a[1] - b[1] || a[2] - b[2]);
  } else hits.sort((a, b) => lastOf(a) - lastOf(b) || b[4] - a[4]);
  // The counts stay about current postings; last-seen ones are counted on their own.
  const cur = hits.filter(r => !lastOf(r)), lastPosts = new Set(hits.filter(lastOf).map(r => r[1]));
  const posts = new Set(cur.map(r => r[1])), cos = new Set(cur.map(r => r[0]));
  const nLast = nOf("posting", lastPosts.size);
  // 8 Dec: a company whose board blocks reads gets the reason in place of
  // "No current postings match", which would send someone to change filters.
  const gone = !ca && coIdx >= 0 && (PAY.blocked || {})[String(coIdx)];
  const amtText = amt === null ? "" : hourly(amt) ? t("payHourly", { range: ca ? t("payCad", { range: cents(amt) }) : cents(amt) }) : ca ? t("payCad", { range: money(amt) }) : money(amt);
  // 14 Dec: a blocked company with last-seen rows that the filters hide isn't "not shown".
  const goneHasLast = gone && (ca ? PAY.ca.rows : PAY.rows).some(r => r[0] === coIdx && PAY.postings[r[1]][9]);
  let countText = !hits.length ? (gone ? t(goneHasLast ? "payBlockedLastNone" : "payBlockedCo", { company: selectedCompany.name, date: gone }) : t("payNone"))
    : !posts.size ? t("payCountOnlyLast", { n: nLast })
    : amt !== null ? ""
    : t(lastPosts.size ? "payCountLast" : "payCount", { p: nOf("posting", posts.size), c: nOf("company", cos.size), n: nLast });
  // 14 Dec: a blocked company's ranges are now its last read, shown as last seen.
  if (gone && lastPosts.size) countText = t("payBlockedLast", { company: selectedCompany.name, date: gone }) + " " + countText;
  // 1 Dec ("all the added bits are a bit much and overloaded"): the lines between
  // the filters and the table were cut to one count. Gone: the range count beside
  // the posting count, the "Showing base pay ranges only" note (the covers box and
  // the count both say it), "Levels are our match" (each row says what it matched),
  // and the coverage note, which now opens with the by-company list. The role-type
  // split only shows when no role type is chosen.
  // 17 Dec: three lines say where the amount falls; the list holds the open line's
  // postings. With only last-seen postings (a company whose board blocks reads), the
  // lines count those and say last-seen.
  const fallBox = document.getElementById("pay-fall"), falls = amt !== null && hits.length > 0;
  let list = hits, open = -1;
  // What narrows the results, in words: the line under the three counts and the
  // page to print both say it.
  const title = payEls.q.value.trim(), fam = role === "" ? "" : PAY.families[+role];
  const narrowed = [ca ? (prov ? STR.provNames[prov] : t("payCaWhere")) : all ? t("payWhereAll").toLowerCase() : shownPlace.label,
    level === "none" ? t("payNoLevel").toLowerCase() : level && (STR.levelNames[level] || level),
    dist && t("payFallNearSub", { n: dist, place: origin.label }), work && STR.payWorkNames[work], since && t("payFallSince", { date: since })];
  const fallN = [];
  // A new place, company, title or amount is a new question, so it opens on the first
  // line again; a filter keeps the line that's open.
  const asked = [pid, coIdx, q, amtRaw, ca, all].join("|");
  if (asked !== payFallFor) { payFallFor = asked; payFall = null; }
  // 17 Dec: which of the postings found have changed, and which way. A posting whose
  // ranges moved in different directions moved both ways.
  const moved = new Map();
  for (const r of cur) {
    const w = wasOf.get(r);
    if (w) { const k = wasKind(r, w); moved.set(r[1], moved.has(r[1]) && moved.get(r[1]) !== k ? 2 : k); }
  }
  const wasOpen = payFall === "was" && moved.size > 0;
  fallBox.hidden = !falls;
  if (!falls) sayFall("");
  if (!falls) document.getElementById("pay-list").setAttribute("aria-label", document.getElementById("pay-heading").textContent);
  if (falls) {
    const what = posts.size ? "posting" : "last", counted = posts.size ? cur : hits;
    const on = f => r => fallOf.get(r[1]) === f, has = FALL.map((_, f) => hits.some(on(f)));
    open = FALL.indexOf(payFall);
    if (wasOpen) open = -1;
    else if (open < 0 || !has[open]) open = FALL.findIndex((_, f) => counted.some(on(f)));
    document.getElementById("pay-heading").textContent = selectedCompany ? t("payFallHeadingCo", { amt: amtText, company: selectedCompany.name }) : t("payFallHeading", { amt: amtText });
    // Everything that narrows the counts is named, since the filters sit below them.
    document.getElementById("pay-fall-sub").textContent = t("payFallSub", { covers: PAY.covers[+cov],
      what: [title || fam || t("payFallAnyTitle"), title && fam, ...narrowed].filter(Boolean).join(", ") });
    FALL.forEach((name, f) => {
      const mine = counted.filter(on(f)), n = new Set(mine.map(r => r[1])).size, c = nOf("company", new Set(mine.map(r => r[0])).size);
      const last = posts.size ? new Set(hits.filter(r => lastOf(r) && on(f)(r)).map(r => r[1])).size : 0;
      const text = document.getElementById("pay-fall-" + name + "-text"), btn = document.getElementById("pay-fall-" + name);
      fallN.push([n, new Set(mine.map(r => r[0])).size]);
      text.replaceChildren(el("div", "n", STR.payFallLines[name][Math.min(n, 2)].replace("{p}", nOf(what, n))));
      // With one company picked, its name is in the heading, so the count of companies goes.
      const lastN = last.toLocaleString("en-US"), many = n && coIdx < 0;
      const sub = many && last ? t("payFallCosLast", { c, n: lastN }) : many ? c : last ? t(n ? "payFallPlusLast" : "payFallLast", { n: lastN }) : "";
      if (sub) text.append(el("div", "sub", sub));
      btn.hidden = !has[f];
      btn.textContent = t(f === open ? "payFallShowing" : "payFallShow");
      if (f === open) btn.setAttribute("aria-current", "true"); else btn.removeAttribute("aria-current");
      btn.parentNode.classList.toggle("on", f === open);
    });
    if (!wasOpen) document.getElementById("pay-list").setAttribute("aria-label", [...document.getElementById("pay-fall-" + FALL[open] + "-text").children].map(x => x.textContent).join(", "));
    sayFall(document.getElementById("pay-heading").textContent + ": " + FALL.map(n => document.getElementById("pay-fall-" + n + "-text").firstChild.textContent).join(", ") + ".");
    // Only the ranges that put a posting on the line, so each row shown fits it.
    // "Start above" opens with the ranges nearest the amount.
    list = hits.filter(r => on(open)(r) && fallOfRow(r) === open);
    // The others open with the highest. A posting's ranges stay together.
    const edge = new Map(), up = open === 0;
    for (const r of list) { const v = up ? r[3] : -r[4]; edge.set(r[1], Math.min(edge.has(r[1]) ? edge.get(r[1]) : Infinity, v)); }
    list.sort((a, b) => lastOf(a) - lastOf(b) || edge.get(a[1]) - edge.get(b[1]) || a[1] - b[1] || (up ? a[3] - b[3] : b[4] - a[4]));
    document.getElementById("pay-intro").textContent += " " + t("payFallNew");
  }
  document.getElementById("pay-was").hidden = !moved.size;
  wasCloses = wasOpen && !falls;
  if (moved.size) {
    const kinds = [0, 0, 0], n = x => x.toLocaleString("en-US"), btn = document.getElementById("pay-was-show");
    for (const k of moved.values()) kinds[k]++;
    const text = STR.payWasCount[posts.size === 1 ? 0 : 1].replace("{n}", n(moved.size)).replace("{p}", n(posts.size)).replace("{date}", PAY.wasSince);
    document.getElementById("pay-was-text").replaceChildren(el("div", "n", text),
      el("div", "sub", t("payWasNote", { kinds: kinds.map((x, k) => x ? STR.payWasKinds[k].replace("{n}", n(x)) : "").filter(Boolean).join(", ") })));
    if (!falls) sayFall(text + ".");
    btn.textContent = t(!wasOpen ? "payFallShow" : falls ? "payFallShowing" : "payWasAll");
    if (wasOpen && falls) btn.setAttribute("aria-current", "true"); else btn.removeAttribute("aria-current");
    btn.parentNode.classList.toggle("on", wasOpen);
    if (wasOpen) {
      // Newest change first: the later the old range was still there, the newer the change.
      list = cur.filter(r => wasOf.has(r)).sort((a, b) => wasOf.get(b)[2].localeCompare(wasOf.get(a)[2]) || a[0] - b[0] || a[1] - b[1] || b[4] - a[4]);
      document.getElementById("pay-list").setAttribute("aria-label", text);
    }
  }
  // One button to narrow to jobs near the place or remote, and back. It is the
  // Distance filter, so More filters shows it too.
  // Not for the opening example, whose place nobody picked.
  const nearBtn = document.getElementById("pay-near"), nearN = falls && !shownExample && origin && !ca && !dist ? [...posts].filter(pi => within(PAY.postings[pi], NEAR_MILES)).length : 0;
  nearBtn.hidden = !(falls && !ca && !shownExample && (dist || (nearN && nearN < posts.size)));
  nearBtn.textContent = dist ? (selectedCompany ? t("payFallFarCo", { company: selectedCompany.name }) : t(all ? "payFallFarAll" : "payFallFar")) : origin ? t("payFallNear", { place: origin.label, n: nearN.toLocaleString("en-US") }) : "";
  if (falls && posts.size && posts.size < FEW) countText = STR.payFallFew[posts.size === 1 ? 0 : 1].replace("{n}", posts.size);
  const offs = [[offSilent, "payFallSilent"], [offCovers, "payFallOther"], [offUnit, hourly(amt) ? "payFallYearly" : "payFallHourly"]], told = new Set(posts);
  if (!hits.length && !gone) {
    if (amt !== null && hourly(amt) && offUnit.size) countText += " " + t("payFallRead", { amt: amtText });
    else if (!offs.some(([s]) => s.size) && !role && !level && !since && !work && !dist && !prov && (!cov || payCoversAuto) && /\s/.test(payEls.q.value.trim())) countText += " " + t("payShorter");
  }
  if (falls && posts.size && role === "" && !q) {
    const fam = new Map();
    for (const pi of new Set(list.filter(r => !lastOf(r)).map(r => r[1]))) { const f = PAY.families[PAY.postings[pi][1]]; fam.set(f, (fam.get(f) || 0) + 1); }
    if (fam.size) countText += " " + t("payByRole", { list: [...fam].sort((a, b) => b[1] - a[1]).map(([f, n]) => f + " " + n).join(", ") });
  }
  // Each posting is told once, and not at all if one of its ranges was compared.
  for (const [set, key] of offs) {
    const left = [...set].filter(pi => !told.has(pi));
    for (const pi of left) told.add(pi);
    if (left.length) countText += " " + STR[key][left.length === 1 ? 0 : 1].replace("{n}", left.length.toLocaleString("en-US"));
  }
  if (noLevel.size) countText += " " + t("payLevelNone", { n: nOf("posting", noLevel.size) });
  if (noDate.size) countText += " " + t("paySinceNoDate", { n: nOf("posting", noDate.size) });
  if (noWork.size) countText += " " + t("payWorkNone", { n: nOf("posting", noWork.size) });
  if (noPlace.size) countText += " " + t("payDistNone", { n: nOf("posting", noPlace.size) });
  if (noProv.size) countText += " " + t("payProvNone", { n: nOf("posting", noProv.size) });
  // An amount that can't be read says so in the count line, which had its own line before.
  if (amtRaw && amt === null) countText = t("payAmtBad");
  document.getElementById("pay-count").textContent = countText.trim();
  // 15 Dec (UX review): no match and a filter set gets a way forward.
  // Only filters that apply in this view (a hidden box, like Distance in the Canada view,
  // narrows nothing), and not for a blocked company with nothing to show.
  document.getElementById("pay-clear-box").hidden = !!hits.length || (gone && !goneHasLast)
    || !PAY_CLEARABLE().some(e => e.value !== "" && !e.closest("[hidden]"));
  payPlace(!!(payEls.q.value.trim() || amtRaw));
  const tb = document.getElementById("pay-rows"); tb.replaceChildren();
  for (const r of list.slice(0, payShown)) {
    const [ci, pi, zi, mn, mx, covers, lvlR, r8] = r, where = ca ? caWhere(r) : zi === -1 ? t("payAnyZone") : DATA.companies.list[ci].zones[zi];
    const co = DATA.companies.list[ci], post = PAY.postings[pi], tr = document.createElement("tr");
    // A posting whose link the build dropped (not a web link, 2 Dec) shows its title unlinked.
    const tdJ = el("td"); const a = el(post[3] ? "a" : "span", "", post[0]);
    if (post[3]) { a.href = post[3]; a.target = "_blank"; a.rel = "noopener"; }
    tdJ.append(el("div", "co", co.name), a, el("div", "sub", PAY.families[post[1]] + (post[9] ? " \u00b7 " + t("payLastSeen", { date: post[9] }) : post[4] ? " \u00b7 " + t("payPosted", { date: post[4] }) : "")
      + (post[7] ? " \u00b7 " + STR.payWorkNames[post[7]] : "")));
    const lv = lvlR || post[2];
    const tdL = el("td"); tdL.append(el("div", "", lv ? (STR.levelNames[lv] || lv) : t("payNoLevel")));
    const word = lvlR ? r8 : post[6];
    if (lv) tdL.append(el("div", "sub", word ? (lvlR ? t("payFromRange", { word }) : t("payFromTitle", { word })) : ""));
    const tdR = el("td"); tdR.append(el("div", "amt", payAmount(mn, mx, ca)));
    const w = wasOf.get(r);
    if (w) tdR.append(el("div", "sub", t("payWas", { range: payAmount(w[0], w[1], ca), date: w[2] })));
    tdR.append(el("div", "sub", where));
    const tdC = el("td"); tdC.append(el("span", "tag", PAY.covers[covers]));
    if (post[5].length) tdC.append(el("div", "sub", t("payAlso", { what: post[5].map(w => STR.payAlsoWords[w]).join(", ") })));
    const wr = el("a", "wrong", t("wrong"));
    wr.href = "mailto:" + t("contactEmail") + "?subject=" + encodeURIComponent(t("payWrongSubject", { company: co.name, title: post[0] }))
      + "&body=" + encodeURIComponent(t("payWrongBody", { title: post[0], company: co.name, level: lv ? (STR.levelNames[lv] || lv) : t("payNoLevel"),
        range: payAmount(mn, mx, ca), zone: where, covers: PAY.covers[covers], url: post[3],
        page: location.origin + location.pathname + location.hash }));
    tdC.append(wr);
    tr.append(tdJ, tdL, tdR, tdC); tb.append(tr);
  }
  // Coverage: postings without a range are data too (DevOps Docket review).
  const covP = document.getElementById("pay-coverage"), covAll = document.getElementById("pay-coverage-all");
  // The coverage counts are of US postings, so they don't show for Canada (3 Dec).
  if (ca) { covP.hidden = true; covAll.hidden = true; }
  else if (coIdx >= 0) {
    const cv = PAY.coverage[String(coIdx)];
    covAll.hidden = true;
    covP.hidden = !cv;
    covP.textContent = cv ? t("payCoverageCo", { company: selectedCompany.name, date: cv[3] || PAY.snapshot, shown: cv[2], read: cv[0], ranged: cv[1] }) + " " + t("payCoverageNote") : "";
  } else {
    covP.hidden = true;
    document.getElementById("pay-coverage-note").textContent = t("payCoverageNote");
    covAll.hidden = false;
    document.getElementById("pay-coverage-summary").textContent = t("payCoverageSummary");
    const ul = document.getElementById("pay-coverage-list"); ul.replaceChildren();
    // Companies not shown because their board blocks reads (8 Dec) sit in the
    // same list, in the same company order.
    const keys = [...new Set([...Object.keys(PAY.coverage), ...Object.keys(PAY.blocked || {})])].sort((a, b) => a - b);
    const lastCos = new Set(PAY.rows.filter(r => PAY.postings[r[1]][9]).map(r => r[0]));
    for (const k of keys) {
      const cv = PAY.coverage[k], name = DATA.companies.list[+k].name;
      ul.append(el("li", "", cv ? t(cv[3] && cv[3] !== PAY.snapshot ? "payCoverageLineDated" : "payCoverageLine",
        { company: name, date: cv[3], shown: cv[2], read: cv[0], ranged: cv[1] }) : t(lastCos.has(+k) ? "payBlockedLineLast" : "payBlockedLine", { company: name, date: PAY.blocked[k] })));
    }
  }
  const more = document.getElementById("pay-more");
  more.hidden = list.length <= payShown; more.textContent = t("payMore");
  // 17 Dec: what the page to print is made from. Last-seen postings go on it only
  // when there are no current ones (a company whose board blocks reads).
  // 23 Dec: not while the range-change list is open. The page is laid out by the
  // open line, and with that list open no line is, so its headings came out blank.
  const bad = amtRaw && amt === null, onSheet = bad || wasOpen ? [] : posts.size ? list.filter(r => !lastOf(r)) : list;
  document.getElementById("pay-print-box").hidden = !onSheet.length;
  paySheet = { rows: onSheet, every: bad ? [] : posts.size ? cur : hits, ca, all, cov, co: selectedCompany, posts: posts.size,
    // last: only postings missing from their company's newest read; blocked: because its board blocks reads.
    last: !posts.size, blocked: !posts.size && gone ? gone : "",
    amtText: falls ? amtText : "", lines: falls ? fallN : null, line: falls ? FALL[open] : "",
    what: title || fam || t("payFallAnyTitle"),
    where: [title && fam, all && !ca ? t("sheetAllUS") : narrowed[0], ...narrowed.slice(1)].filter(Boolean).join(", ") };
}

// ---- A page to print for the pay talk (17 Dec) ----
// The pay section's results on one page: the three counts, then one posting per
// company with its link written out. It is looked over before printing: a company
// that isn't a fair comparison can be taken off, and the pay amount can be left
// off a page that will be handed to someone. Made here in the browser; nothing is
// sent or stored, and what was removed is forgotten when the page closes.
const SHEET_STEP = 10;
let paySheet = null;
// data: the results as they were when the page opened, so nothing that redraws the
// pay section underneath can change a page someone is trimming.
const sheet = { open: false, data: null, gone: new Set(), shown: SHEET_STEP, top: 0, title: document.title, amtFor: "" };
function renderSheet() {
  const s = sheet.data, id = x => document.getElementById(x), withAmt = !!s.lines && id("sheet-amt").checked;
  id("sheet-amt-box").hidden = !s.lines;
  id("sheet-heading").textContent = s.co ? t("sheetHeadingCo", { company: s.co.name, what: s.what }) : t("sheetHeading", { what: s.what });
  // Postings not in a company's newest read: the page says how it knows them. A board
  // that blocks reads hasn't closed its postings, so they aren't called closed.
  const read = s.blocked ? t("payBlockedLast", { company: s.co.name, date: s.blocked }) : s.last ? t("sheetReadLast")
    : PAY.oldest && PAY.oldest !== PAY.snapshot ? t("sheetReadSpan", { from: PAY.oldest, to: PAY.snapshot }) : t("sheetRead", { date: PAY.snapshot });
  // With "Any" for what the range covers, each range says its own kind below.
  id("sheet-sub").textContent = [s.where[0].toUpperCase() + s.where.slice(1) + ".", s.cov !== "" && PAY.covers[+s.cov] + ".", read].filter(Boolean).join(" ");
  const who = ([n, c]) => s.co ? nOf("posting", n) : t("sheetWho", { p: nOf("posting", n), c: nOf("company", c) });
  id("sheet-lines").hidden = !withAmt;
  id("sheet-lines").replaceChildren(...(withAmt ? FALL.map((name, f) =>
    el("li", name === s.line ? "on" : "", STR.sheetLines[name][Math.min(s.lines[f][0], 2)].replace("{who}", who(s.lines[f])).replace("{amt}", s.amtText))) : []));
  id("sheet-few").hidden = s.last || s.posts >= FEW;
  id("sheet-few").textContent = STR.payFallFew[s.posts === 1 ? 0 : 1].replace("{n}", s.posts);
  id("sheet-list-heading").textContent = withAmt ? STR[s.co ? "sheetListCo" : "sheetList"][s.line] : t(s.co ? "sheetListPlainCo" : "sheetListPlain");
  // With the amount left off, the list is every match, highest first: the postings of
  // one line would start just above the amount and give it away.
  // One posting per company, the first in the list's order; with a company picked,
  // each of its postings. Removing one lets the next in.
  const entries = [], at = new Map();
  let total = 0;
  for (const r of withAmt ? s.rows : s.every) {
    const key = s.co ? r[1] : r[0];
    if (!at.has(key)) { at.set(key, { key, pi: r[1], ci: r[0], rows: [] }); total++; if (!sheet.gone.has(key)) entries.push(at.get(key)); }
    if (at.get(key).pi === r[1]) at.get(key).rows.push(r);
  }
  const shown = entries.slice(0, sheet.shown);
  // The date stays in one piece when a line wraps.
  const dated = (key, title, date) => {
    const [a, b] = t(key, { title, date: "\u0000" }).split("\u0000"), div = el("div", "sub");
    div.append(a, el("span", "date", date), b);
    return div;
  };
  id("sheet-list").replaceChildren(...shown.map(e => {
    const post = PAY.postings[e.pi], name = DATA.companies.list[e.ci].name, li = el("li"), info = el("div", "info"), ranges = el("div", "ranges");
    // With a company picked its name is in the heading, so the job title leads each row.
    const when = post[9] ? ["sheetLast", "sheetLastOn"] : post[4] ? ["sheetPosted", "sheetPostedOn"] : null;
    if (s.co) info.append(el("div", "co", post[0]), when ? dated(when[1], "", post[9] || post[4]) : "");
    else info.append(el("div", "co", name), when ? dated(when[0], post[0], post[9] || post[4]) : el("div", "sub", post[0]));
    if (post[3]) { const a = el("a", "link", post[3].replace(/^https:\/\//, "")); a.href = post[3]; a.target = "_blank"; a.rel = "noopener"; info.append(a); }
    for (const r of e.rows) {
      const where = s.ca ? caWhere(r) : r[2] === -1 ? t("payAnyZone") : DATA.companies.list[r[0]].zones[r[2]];
      const note = [r[6] && (STR.levelNames[r[6]] || r[6]), (s.all || s.ca) && where, s.cov === "" && PAY.covers[r[5]]].filter(Boolean).join(" \u00b7 ");
      ranges.append(el("div", "amt", payAmount(r[3], r[4], s.ca)));
      if (note) ranges.append(el("div", "sub", note));
    }
    const btn = el("button", "linkbtn", t("sheetRemove")); btn.type = "button";
    btn.setAttribute("aria-label", t("sheetRemoveName", { name: s.co ? post[0] : name }));
    btn.addEventListener("click", () => {
      const at = [...li.parentNode.children].indexOf(li);
      sheet.gone.add(e.key); renderSheet();
      // Focus stays where the person was: the row now in that place, or the one before.
      const rows = id("sheet-list").children, next = rows[Math.min(at, rows.length - 1)];
      (next ? next.querySelector("button") : id("sheet-back")).focus();
    });
    li.append(info, ranges, btn);
    return li;
  }));
  // How much of what was found is on the page, counting what was taken off.
  id("sheet-shown").textContent = STR[s.co ? "sheetShownCo" : "sheetShown"][total === 1 ? 0 : 1].replace("{n}", shown.length.toLocaleString("en-US")).replace("{total}", total.toLocaleString("en-US"));
  id("sheet-empty").hidden = shown.length > 0;
  id("sheet-print").hidden = !shown.length;
  id("sheet-more").hidden = entries.length <= sheet.shown;
}
function openSheet() {
  // What is on screen may be waiting on the typing delay; the page is made from
  // what the boxes say now.
  clearTimeout(payTyping);
  renderPay();
  if (!paySheet || !paySheet.rows.length) return;
  Object.assign(sheet, { open: true, data: paySheet, shown: SHEET_STEP, top: scrollY });
  sheet.gone.clear();
  // Left off stays left off while the amount is the same.
  if (sheet.amtFor !== paySheet.amtText) { sheet.amtFor = paySheet.amtText; document.getElementById("sheet-amt").checked = true; }
  document.body.classList.add("sheet-open");
  document.getElementById("sheet").hidden = false;
  renderSheet();
  // One step in the browser's history, same address, so its back button closes the page.
  try { history.pushState({ sheet: true }, ""); } catch (e) {}
  scrollTo(0, 0);
  document.getElementById("sheet").focus({ preventScroll: true });
}
function closeSheet() {
  if (!sheet.open) return;
  sheet.open = false; sheet.data = null;
  document.body.classList.remove("sheet-open");
  document.getElementById("sheet").hidden = true;
  for (const x of ["sheet-lines", "sheet-list"]) document.getElementById(x).replaceChildren();
  scrollTo(0, sheet.top);
  document.getElementById("pay-print").focus({ preventScroll: true });
}
for (const [id, key] of [["pay-print", "sheetOpen"], ["sheet-back", "sheetBack"], ["sheet-print", "sheetPrint"], ["sheet-amt-label", "sheetShowAmt"], ["sheet-more", "sheetMore"], ["sheet-foot", "sheetFoot"], ["sheet-empty", "sheetEmpty"]])
  document.getElementById(id).textContent = t(key);
document.getElementById("pay-print").addEventListener("click", openSheet);
document.getElementById("sheet-print").addEventListener("click", () => window.print());
// The saved PDF takes its name from the page title. Only while printing, so the
// search never sits in a tab title or the browser's history.
window.addEventListener("beforeprint", () => { if (sheet.open) document.title = document.getElementById("sheet-heading").textContent; });
window.addEventListener("afterprint", () => { document.title = sheet.title; });
document.getElementById("sheet-amt").addEventListener("change", () => { sheet.shown = SHEET_STEP; renderSheet(); });
document.getElementById("sheet-more").addEventListener("click", () => {
  const was = document.getElementById("sheet-list").children.length;
  sheet.shown += SHEET_STEP; renderSheet();
  // The button can hide itself, so focus goes to the first posting it added.
  const first = document.getElementById("sheet-list").children[was];
  if (first) first.querySelector("button").focus();
});
document.getElementById("sheet-back").addEventListener("click", () => {
  if (history.state && history.state.sheet) history.back(); else closeSheet();
});
window.addEventListener("popstate", closeSheet);
window.addEventListener("hashchange", closeSheet);
// A reload while the page was open leaves its history step behind; clear it, so
// the next press of the browser's back button does what it says.
try { if (history.state && history.state.sheet) history.replaceState(null, ""); } catch (e) {}
document.getElementById("pay-more").addEventListener("click", () => { payShown += 50; renderPay(); });
document.getElementById("company-zones-show").addEventListener("click", () => {
  zonesOpenFor = selectedCompany; renderCompanyPanel();
  document.getElementById("company-zones").focus();
});
document.getElementById("pay-near").addEventListener("click", () => {
  payEls.dist.value = payEls.dist.value ? "" : String(NEAR_MILES); payShown = 50; renderPay();
  if (document.getElementById("pay-near").hidden) document.getElementById("pay-heading").focus();
});
// Clear filters (15 Dec): everything that narrows the postings except Country and
// "Show ranges for", which choose what to look at rather than filter it.
// Province counts as a filter like Distance does (15 Dec review).
const PAY_CLEARABLE = () => [payEls.role, payEls.level, payEls.covers, payEls.since, payEls.work, payEls.dist, payEls.prov, payEls.q, payEls.amt];
document.getElementById("pay-clear").textContent = t("payClear");
document.getElementById("pay-clear").addEventListener("click", () => {
  for (const e of PAY_CLEARABLE()) e.value = "";
  // Focus first: the button hides itself, and with focus inside the section it stays
  // where it is in every browser (payPlace won't move it), with the results in view.
  document.getElementById("pay-heading").focus();
  payCoversAuto = false; payShown = 50; renderPay();
});


// ---- Company search (24 Nov, Randi: too many companies for a dropdown) ----
// A company on its own shows that company's published zone list and its map;
// with a place it narrows the table to that one company's row.
const cInput = document.getElementById("company-input");
const cList = document.getElementById("company-options");
let cMatches = [], cActive = -1;
const slug = s => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
function companySearch(q) {
  const n = norm(q.trim());
  if (!n) return [];
  return [...DATA.companies.list, ...(DATA.others || []).map(o => ({ ...o, other: true }))]
    .map(co => { const k = norm(co.name); return [k.startsWith(n) ? 0 : k.split(/\s+/).some(w => w.startsWith(n)) ? 1 : k.includes(n) ? 2 : -1, co]; })
    .filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0] || (a[1].other ? 1 : 0) - (b[1].other ? 1 : 0) || a[1].name.localeCompare(b[1].name)).map(x => x[1]);
}
function showCompanyOptions() {
  cList.replaceChildren();
  if (!cInput.value.trim()) { cList.hidden = true; cInput.setAttribute("aria-expanded", "false"); return; }
  if (!cMatches.length) {
    const li = el("li", "", t("companyNoMatch", { q: cInput.value.trim() })); li.setAttribute("aria-disabled", "true"); cList.append(li);
  }
  cMatches.forEach((co, i) => {
    const li = el("li"); li.id = "copt-" + i; li.setAttribute("role", "option");
    li.setAttribute("aria-selected", i === cActive ? "true" : "false");
    li.append(el("span", "", co.name), el("span", "kind", co.other ? t(co.status === "not_read" ? "othersKindNotRead" : "othersKindNoRange")
      : co.one_range ? t("oneRangeKind") : co.city_zones ? t("cityKind", { n: co.zones.length }) : co.zones.length + " zones"));
    li.addEventListener("mousedown", e => { e.preventDefault(); co.other ? showOther(co) : chooseCompany(co); });
    cList.append(li);
  });
  cList.hidden = false; cInput.setAttribute("aria-expanded", "true");
  if (cActive >= 0) cInput.setAttribute("aria-activedescendant", "copt-" + cActive); else cInput.removeAttribute("aria-activedescendant");
}
function renderCompanyPanel() {
  const panel = document.getElementById("company-panel");
  panel.hidden = !selectedCompany;
  if (!selectedCompany) return;
  const co = selectedCompany, zl = DATA.zoneLists[DATA.companies.list.indexOf(co)];
  const byCounty = (DATA.countyAnswers || {})[DATA.companies.list.indexOf(co)];
  // 18 Dec: a long list (58 pay areas) folds behind one button, so the answer for the
  // place isn't pushed far down the page.
  const long = co.zones.length > LADDER_MAX, open = zonesOpenFor === co;
  document.getElementById("company-zones").hidden = long && !open;
  document.getElementById("company-zones-box").hidden = !long || open;
  document.getElementById("company-zones-show").textContent = t("companyZonesShow", { n: co.zones.length });
  document.getElementById("company-kind").textContent = t(co.one_range || co.city_zones ? "oneRangeCompanyKind" : "companyKind");
  document.getElementById("company-name").textContent = co.name;
  const ul = document.getElementById("company-zones"); ul.replaceChildren();
  co.zones.forEach((z, i) => {
    const li = el("li"); const parts = [...zl.zones[i].metros, ...zl.zones[i].states];
    if (zl.zones[i].rest) parts.push(t(co.one_range ? "oneRangeEverywhere" : "companyRest"));
    const sw = el("span", "swatch"); sw.style.background = zoneColor(co, z); sw.style.display = "inline-block"; sw.style.marginRight = "0.4rem"; sw.style.verticalAlign = "-0.15rem";
    const nm = el("span", "zname"); nm.append(sw, z);
    li.append(nm, el("span", "zplaces", parts.join(" \u00b7 ")));
    ul.append(li);
  });
  if (zl.unlisted) { const li = el("li"); li.append(el("span", "zplaces", t("companyUnlisted", { text: zl.unlisted }))); ul.append(li); }
  const meta = document.getElementById("company-meta"); meta.replaceChildren();
  const a = el("a", "", new URL(co.source).hostname.replace(/^www\./, "")); a.href = co.source; a.target = "_blank"; a.rel = "noopener";
  meta.append(co.one_range ? t("oneRangeMeta") + " " : co.city_zones ? t("cityMeta") + " " : (byCounty ? "" : t("companyOrder") + " ") + t("basisLabel") + STR.basis[co.basis] + ". ", a, " \u00b7 " + t("checked", { date: co.checked }));
}
function writeHash() {
  const parts = [];
  if (shownPlace && !shownExample) parts.push(shownPlace.hashId || shownPlace.id);
  if (selectedCompany) parts.push("co=" + slug(selectedCompany.name));
  try { history.replaceState(null, "", parts.length ? "#" + parts.join("&") : location.pathname); } catch (e) {}
}
function chooseCompany(co) {
  selectedCompany = co; cInput.value = co ? co.name : ""; cMatches = []; cActive = -1;
  cList.hidden = true; cInput.setAttribute("aria-expanded", "false");
  renderCompanyPanel(); paintMap(); if (shownPlace) render(shownPlace, shownKind); writeHash();
  ring(co ? document.getElementById("company-panel") : document.querySelector("section.place:not(.company-panel)"));
}
cInput.addEventListener("input", () => {
  if (!cInput.value.trim() && selectedCompany) { chooseCompany(null); return; }
  cMatches = companySearch(cInput.value); cActive = cMatches.length ? 0 : -1; showCompanyOptions();
});
cInput.addEventListener("keydown", e => {
  if (e.key === "ArrowDown" && cMatches.length) { cActive = (cActive + 1) % cMatches.length; showCompanyOptions(); e.preventDefault(); }
  else if (e.key === "ArrowUp" && cMatches.length) { cActive = (cActive - 1 + cMatches.length) % cMatches.length; showCompanyOptions(); e.preventDefault(); }
  else if (e.key === "Enter" && cActive >= 0) { const co = cMatches[cActive]; co.other ? showOther(co) : chooseCompany(co); e.preventDefault(); }
  else if (e.key === "Escape") { cList.hidden = true; cInput.setAttribute("aria-expanded", "false"); }
});
cInput.addEventListener("blur", () => { cList.hidden = true; cInput.setAttribute("aria-expanded", "false"); });
document.getElementById("company-clear").addEventListener("click", () => chooseCompany(null));
// The other companies: one line each, the reason in words and a link to the site.
const othersList = document.getElementById("others-list");
document.getElementById("others-heading").textContent = t("othersHeading");
document.getElementById("others-intro").textContent = t("othersIntro");
(DATA.others || []).forEach(o => {
  const li = el("li"); li.id = "other-" + slug(o.name); li.tabIndex = -1;
  const a = el("a", "", o.name); a.href = o.source; a.target = "_blank"; a.rel = "noopener";
  li.append(a, ": " + (o.status === "not_read" ? t("othersNotRead") : t("othersNoRange", { n: o.read, date: o.checked })));
  othersList.append(li);
});
document.getElementById("others-box").hidden = !(DATA.others || []).length;
function showOther(o) {
  cInput.value = ""; cMatches = []; cActive = -1; cList.hidden = true; cInput.setAttribute("aria-expanded", "false");
  const box = document.getElementById("others-box"); box.open = true;
  const li = document.getElementById("other-" + slug(o.name));
  if (li) { li.scrollIntoView({ block: "center" }); li.focus(); }
}
initMap();
input.addEventListener("input", () => { matches = search(input.value); active = matches.length ? 0 : -1; showOptions(); });
input.addEventListener("keydown", e => {
  if (e.key === "ArrowDown" && matches.length) { active = (active + 1) % matches.length; showOptions(); e.preventDefault(); }
  else if (e.key === "ArrowUp" && matches.length) { active = (active - 1 + matches.length) % matches.length; showOptions(); e.preventDefault(); }
  else if (e.key === "Enter" && active >= 0) { choose(matches[active]); e.preventDefault(); }
  else if (e.key === "Escape") { list.hidden = true; input.setAttribute("aria-expanded", "false"); }
});
input.addEventListener("blur", () => { list.hidden = true; input.setAttribute("aria-expanded", "false"); });

const LAST_PLACE_KEY = "pzm-place";
function lastPlaceId() { try { return localStorage.getItem(LAST_PLACE_KEY); } catch (e) { return null; } }
// A place from its id: a metro or state ("m19740", "st-CO"), or a county ("c06033")
// once towns.json has loaded.
function placeFromId(h) {
  return (h && Object.prototype.hasOwnProperty.call(placeById, h) ? placeById[h] : null) || (h && h.startsWith("c") && countyById[h.slice(1)] ? countyPlace(h.slice(1), countyById[h.slice(1)]) : null);
}
function fromHash() {
  // "#m19740", "#m19740&co=asana" or "#co=asana" (older links are just the place id).
  const parts = location.hash.slice(1).split("&");
  const coPart = parts.find(x => x.startsWith("co="));
  const co = coPart ? DATA.companies.list.find(c => slug(c.name) === coPart.slice(3)) : null;
  const h = parts.find(x => x && !x.startsWith("co=")) || "";
  const changed = co !== selectedCompany;
  if (changed) { selectedCompany = co || null; cInput.value = co ? co.name : ""; renderCompanyPanel(); if (counties.length) paintMap(); }
  const p = placeFromId(h);
  if (p) { input.value = p.label; render(p, false); return true; }
  // 18 Dec: a link that changes only the company redraws the place too. It didn't, and a
  // pay scale stayed on screen under the next company's name.
  if (changed && shownPlace) render(shownPlace, shownKind);
  return !!co && !h;
}
window.addEventListener("hashchange", fromHash);
// 15 Dec: a plain visit opens the last place picked here, if it's still a place;
// a link with a place in it always wins. A county waits for towns.json (below).
if (!fromHash() || !shownPlace) {
  const last = placeFromId(lastPlaceId());
  if (last) { input.value = last.label; render(last, "last"); } else render(placeById["m19740"], true);
}
}
