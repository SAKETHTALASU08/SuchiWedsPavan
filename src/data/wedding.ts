export type Lang = "en" | "te";

export interface BilingualText {
  en: string;
  te: string;
}

export type TimeOfDay = "morning" | "evening" | "night";

export interface ProgrammeEvent {
  id: string;
  period: TimeOfDay;
  timeEn: string;
  timeTe: string;
  title: BilingualText;
  description: BilingualText;
  overlapNote?: BilingualText;
  venue: BilingualText;
  venueShort: BilingualText;
  mapsUrl: string;
  dressCode: BilingualText;
  swatches: { name: string; hex: string }[];
  accentHex: string;
  isMuhurtham?: boolean;
}

export interface ChapterMeta {
  id: string;
  numeral: string;
  label: BilingualText;
}

export const SITE_URL = "https://suchiwedspavan.vercel.app";

export const CHAPTERS: ChapterMeta[] = [
  { id: "ch-portrait", numeral: "I", label: { en: "Arrival", te: "ఆహ్వానం" } },
  { id: "ch-subhalekha", numeral: "II", label: { en: "Subhalekha", te: "శుభలేఖ" } },
  { id: "ch-muhurtham", numeral: "III", label: { en: "Sumuhurtham", te: "సుముహూర్తం" } },
  { id: "ch-programme", numeral: "IV", label: { en: "Programme", te: "వేడుకలు" } },
  { id: "ch-promise", numeral: "V", label: { en: "Gallery", te: "చిత్రమాలిక" } },
  { id: "ch-akshintalu", numeral: "VI", label: { en: "Akshintalu", te: "అక్షింతలు" } },
  { id: "ch-rsvp", numeral: "VII", label: { en: "RSVP", te: "హాజరు" } },
  { id: "ch-venue", numeral: "VIII", label: { en: "Venue & Info", te: "వేదిక & వివరాలు" } },
];

export const PROGRAMME_GROUPS: {
  period: TimeOfDay;
  label: BilingualText;
  dateNote: BilingualText;
}[] = [
  {
    period: "morning",
    label: { en: "Morning", te: "ఉదయం వేడుకలు" },
    dateNote: { en: "Friday, 18 December 2026", te: "శుక్రవారం, 18 డిసెంబర్ 2026" },
  },
  {
    period: "evening",
    label: { en: "Evening", te: "సాయంత్రం వేడుకలు" },
    dateNote: {
      en: "Friday, 18 December 2026 · Dinner served throughout the evening",
      te: "శుక్రవారం, 18 డిసెంబర్ 2026 · రాత్రి 7:00 నుండి విందు నిరంతరాయంగా ఉంటుంది",
    },
  },
  {
    period: "night",
    label: { en: "Night / Early Hours", te: "రాత్రి / తెల్లవారుజాము" },
    dateNote: {
      en: "Friday night 18 Dec → Early hours of Saturday, 19 Dec 2026",
      te: "శుక్రవారం రాత్రి 18 డిసెం → శనివారం తెల్లవారుజామున 19 డిసెంబర్ 2026",
    },
  },
];

export const WEDDING = {
  monogram: "S&P",
  siteName: {
    en: "Suchita weds Pavan",
    te: "సుచిత వెడ్స్ పవన్",
  },
  familyBanner: {
    en: "Talasu’s wedding invitation",
    te: "తాళాసు వారి వివాహ ఆహ్వానము",
  },
  bride: {
    role: { en: "Chy. La. Sow.", te: "వధువు చి॥ల॥సౌ॥" },
    roleGloss: {
      en: "Chiranjeevi Lakshmi Sowbhagyavati — traditional Telugu blessing for the bride",
      te: "చిరంజీవి లక్ష్మీ సౌభాగ్యవతి — వధువుకు సాంప్రదాయ ఆశీర్వచనం",
    },
    name: { en: "Suchita", te: "సుచిత" },
    parents: {
      en: "Smt. & Sri Talasu Hari Prasad – Sudha Rani",
      te: "శ్రీమతి & శ్రీ తాళాసు హరిప్రసాద్ – సుధారాణి దంపతులు",
    },
    relation: {
      en: "solicit your gracious presence, with family and friends, on the auspicious occasion of the marriage of their only daughter",
      te: "వ్రాయు శుభలేఖార్థములు — మా ఏకైక పుత్రిక",
    },
    hometown: {
      en: "Palasa",
      te: "పలాస",
    },
  },
  groom: {
    role: { en: "Chy.", te: "వరుడు చి॥" },
    roleGloss: {
      en: "Chiranjeevi — traditional Telugu blessing meaning long-lived",
      te: "చిరంజీవి — దీర్ఘాయుష్మాన్ అని ఆశీర్వదించు పదం",
    },
    name: { en: "Pavan Kalyan", te: "పవన్ కళ్యాణ్" },
    parents: {
      en: "only son of Smt. & Sri Lade Mohana Rao – Radha",
      te: "శ్రీమతి & శ్రీ లాడె మోహనరావు – రాధ దంపతుల ఏకైక పుత్రుడు",
    },
    grandparents: {
      en: "grandson of Late Smt. & Sri Lade Malleswar Rao – Padmavathi",
      te: "కీ॥శే॥ శ్రీమతి & శ్రీ లాడె మల్లేశ్వరరావు – పద్మావతి దంపతుల మనుమడు",
    },
  },
  invocation: {
    en: "Srirasthu · Subhamasthu · Avighnamastu",
    te: "శ్రీరస్తు · శుభమస్తు · అవిఘ్నమస్తు",
  },
  slokamTe: [
    "శ్లో॥ శ్రీరామపత్నీ జనకస్యపుత్రీ సీతాంగనా సుందర కోమలాంగీ",
    "భూగర్భజాతా భువనైక మాతా వధూవరాభ్యాం వరదాభవంతు!",
  ],
  dateMeta: {
    en: "Friday night, 18 Dec → Sat 19 Dec 2026, 3:44 AM · Hari Convention Hall, Nimmada Junction",
    te: "శుక్రవారం రాత్రి, 18 డిసెం → శనివారం తె॥ 19 డిసెం 2026, 3:44 AM · హరి కన్వెన్షన్స్, నిమ్మాడ జంక్షన్",
  },
  panchangam: {
    en: "on Friday night, 18th December 2026 → early hours of Saturday, 19th December 2026, at 3:44 AM IST — Revathi Nakshatram, Thula Lagnam —",
    te: "స్వస్తిశ్రీ చాంద్రమాన శ్రీ పరాభవ నామ సం॥ మార్గశిర మాస శుద్ధ నవమి తత్కాల దశమి అనగా తే 18-12-2026 ది శుక్రవారం రాత్రి గం॥ 03-44 ని॥లకు (తె॥ శనివారం, 19 డిసెంబర్ 2026) రేవతి నక్షత్రయుత తులా లగ్నమందు.",
  },
  muhurtham: {
    isoStart: "2026-12-19T03:44:00+05:30",
    isoEnd: "2026-12-19T05:30:00+05:30",
    timeDisplay: "3:44",
    ampm: "am",
    when: {
      en: "Friday night, 18 Dec → Sat 19 Dec 2026, 3:44 AM IST",
      te: "శుక్రవారం రాత్రి, 18 డిసెం → శనివారం తెల్లవారుజామున 19 డిసెం 2026, 3:44 AM",
    },
    nakshatram: {
      en: "Revathi Nakshatram · Thula Lagnam",
      te: "రేవతి నక్షత్రం · తులా లగ్నం",
    },
    ritualNote: {
      en: "Three Knots (Mangalsutra — binding the sacred thread) & Seven Sacred Steps (Saptapadi — vows around the holy fire).",
      te: "మూడు ముళ్ళు (మాంగల్య ధారణ) మరియు ఏడడుగులు (సప్తపది — అగ్నిసాక్షిగా ఏడు పవిత్ర ప్రమాణాలు).",
    },
    skyNote: {
      en: "That night the moon, two-thirds full, travels through Revathi — the bride’s nakshatram — and sets in the west a little after one. The sky above is as it will stand at nine that evening.",
      te: "ఆ రాత్రి మూడింట రెండు వంతులు నిండిన చంద్రుడు రేవతి నక్షత్రంలో సంచరిస్తూ, ఒంటిగంట దాటాక పడమట అస్తమిస్తాడు. పైన కనిపించేది ఆ సాయంత్రం తొమ్మిది గంటల ఆకాశం.",
    },
    medallions: [
      { label: { en: "Night → Dawn", te: "తేదీ" }, value: { en: "18 → 19 Dec", te: "18 → 19 డిసెం" } },
      { label: { en: "Muhurtham", te: "ముహూర్తం" }, value: { en: "Sat 3:44 AM", te: "శని 3:44 AM" } },
      { label: { en: "Nakshatram", te: "నక్షత్రం" }, value: { en: "Revathi", te: "రేవతి" } },
      { label: { en: "Lagnam", te: "లగ్నం" }, value: { en: "Thula", te: "తుల" } },
      { label: { en: "Venue", te: "వేదిక" }, value: { en: "Nimmada Jn", te: "నిమ్మాడ జం." } },
    ],
  },
  venue: {
    name: { en: "Hari Convention Hall", te: "హరి కన్వెన్షన్స్" },
    place: { en: "Nimmada Junction", te: "నిమ్మాడ జంక్షన్" },
    fullAddress: {
      en: "Hari Convention Hall, NH-16, Nimmada Junction, Kotabommali Mandal, Srikakulam District, Andhra Pradesh 532195",
      te: "హరి కన్వెన్షన్స్, NH-16, నిమ్మాడ జంక్షన్, కోటబొమ్మాళి మండలం, శ్రీకాకుళం జిల్లా, ఆంధ్రప్రదేశ్ 532195",
    },
    mapsUrl: "https://maps.app.goo.gl/HV4cijtu8xmFe67q6?g_st=aw",
    templeMapsUrl: "https://maps.app.goo.gl/HV4cijtu8xmFe67q6?g_st=aw",
    embedUrl:
      "https://maps.google.com/maps?q=Hari%20Convention%20Hall%20Nimmada%20Junction&t=&z=14&ie=UTF8&iwloc=&output=embed",
    calendarUrl:
      "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Suchita+%26+Pavan+Kalyan+Wedding+Celebrations&dates=20261218T090000/20261219T060000&ctz=Asia/Kolkata&details=Wedding+Celebrations+of+Suchita+%26+Pavan+Kalyan+at+Hari+Convention+Hall,+Nimmada+Junction.%0A%0A-+Haldi:+18th+Dec,+9:00+AM%0A-+Ammavari+Temple+Visit:+18th+Dec,+11:00+AM%0A-+Alaka+Sambaram:+18th+Dec,+7:00+PM%0A-+Dinner:+18th+Dec,+7:00+PM+onwards%0A-+Reception:+18th+Dec,+8:00+PM%0A-+Marriage+Sumuhurtham:+Friday+night+18+Dec+->+Sat+19+Dec+at+3:44+AM+IST+(Revathi+Nakshatram,+Thula+Lagnam)&location=Hari+Convention+Hall,+Nimmada+Junction",
    travel: {
      parking: {
        en: "Spacious on-site parking available at Hari Convention Hall.",
        te: "హరి కన్వెన్షన్స్ ప్రాంగణంలో విశాలమైన పార్కింగ్ సౌకర్యం ఉంది.",
      },
      railway: {
        en: "Nearest railway stations: Kotabommali (8 km), Palasa (28 km), and Srikakulam Road (35 km).",
        te: "సమీప రైల్వే స్టేషన్లు: కోటబొమ్మాళి (8 కి.మీ), పలాస (28 కి.మీ), శ్రీకాకుళం రోడ్ (35 కి.మీ).",
      },
      stay: {
        en: "Guest accommodations are available in Kotabommali, Tekkali, Palasa, and Srikakulam.",
        te: "అతిథుల వసతి కోసం కోటబొమ్మాళి, టెక్కలి, పలాస మరియు శ్రీకాకుళంలలో హోటళ్లు అందుబాటులో ఉన్నాయి.",
      },
    },
  },
  contacts: [
    {
      label: { en: "Talasu Family (Palasa)", te: "తాళాసు కుటుంబం (పలాస)" },
      phoneDisplay: "+91 94404 05036",
      phoneHref: "tel:+919440405036",
      whatsappDigits: "919440405036",
    },
    {
      label: { en: "Venue & Travel Desk", te: "వేదిక & ప్రయాణ సహాయం" },
      phoneDisplay: "+91 94377 24618",
      phoneHref: "tel:+919437724618",
      whatsappDigits: "919437724618",
    },
  ],
  cordial: {
    hosts: {
      en: "Smt. & Sri Talasu Hari Prasad – Sudha Rani",
      te: "శ్రీమతి & శ్రీ తాళాసు హరిప్రసాద్ – సుధారాణి దంపతులు",
    },
    address: {
      en: "Palasa · Srikakulam District, Andhra Pradesh",
      te: "పలాస · శ్రీకాకుళం జిల్లా, ఆంధ్రప్రదేశ్",
    },
    compliments: {
      en: "with the best compliments from near & dear",
      te: "బంధుమిత్రుల అభినందనలతో…",
    },
    closingQuote: {
      en: "Please join us as Suchita and Pavan take their Three Knots and Seven Sacred Steps into a lifetime of togetherness. Your presence and blessings will make this auspicious celebration truly special for us.",
      te: "కావున తామంతా విచ్చేసి ముత్యాల పందిరిలో వేద మంత్రాల సాక్షిగా మూడు ముళ్ళ బంధంతో ఏడడుగుల అనుబంధంతో “ధర్మేచ, అర్థేచ, కామేచ, మోక్షేచ, నాతిచరామి” అను పవిత్ర పెళ్లి మంత్రాల నడుమ ఒక్కటయ్యే నూతన వధూవరులను మీ చల్లని మనస్సుతో ఆశీర్వదించి మా ఆతిథ్యం స్వీకరించ ప్రార్థన…",
    },
    kanukaTe: [
      "కావున రావాలి తప్పక,",
      "కల్పించుకోవాలి తీరిక,",
      "అదే మాకు గొప్ప కానుక.",
    ],
    colophon: {
      en: "Chy. La. Sow. Suchita & Chy. Pavan Kalyan · Friday night 18 Dec → Sat 19 Dec 2026, 3:44 AM · Hari Convention Hall, Nimmada Junction",
      te: "చి॥ల॥సౌ॥ సుచిత & చి॥ పవన్ కళ్యాణ్ · శుక్ర రాత్రి 18 డిసెం → శని తె॥ 19 డిసెం 2026, 3:44 AM · హరి కన్వెన్షన్స్, నిమ్మాడ జంక్షన్",
    },
  },
  programme: [
    {
      id: "haldi",
      period: "morning",
      timeEn: "9:00 am",
      timeTe: "ఉదయం గం॥ 9:00",
      title: { en: "Haldi", te: "హల్దీ · మంగళ స్నానం" },
      description: {
        en: "Turmeric, marigold showers and the first blessings of the wedding morning.",
        te: "పసుపు, కుంకుమలు మరియు బంతిపూల జల్లులతో మంగళ స్నాన వేడుక.",
      },
      venue: { en: "Hari Convention Hall — Courtyard", te: "హరి కన్వెన్షన్స్ — ప్రాంగణం" },
      venueShort: { en: "Convention Hall", te: "హరి కన్వెన్షన్స్" },
      mapsUrl: "https://maps.app.goo.gl/HV4cijtu8xmFe67q6?g_st=aw",
      dressCode: { en: "Marigold yellow & ivory silk", te: "పసుపు మరియు లేత ఐవరీ పట్టు" },
      swatches: [
        { name: "Turmeric", hex: "#E6A817" },
        { name: "Marigold", hex: "#F07D1E" },
        { name: "Ivory", hex: "#F7F1E1" },
      ],
      accentHex: "#E6A817",
    },
    {
      id: "temple",
      period: "morning",
      timeEn: "11:00 am",
      timeTe: "ఉదయం గం॥ 11:00",
      title: { en: "Ammavari Temple", te: "అమ్మవారి ఆలయ దర్శనం" },
      description: {
        en: "Seeking the goddess’s blessings with family before the evening festivities.",
        te: "కుటుంబ సమేతంగా ఇష్టదైవ అమ్మవారి ఆలయ దర్శనం మరియు ప్రత్యేక పూజ.",
      },
      venue: { en: "Sri Ammavari Temple (near venue)", te: "శ్రీ అమ్మవారి ఆలయం (వేదిక సమీపంలో)" },
      venueShort: { en: "Temple", te: "అమ్మవారి ఆలయం" },
      mapsUrl: "https://maps.app.goo.gl/HV4cijtu8xmFe67q6?g_st=aw",
      dressCode: { en: "Traditional temple silk", te: "సంప్రదాయ పట్టు వస్త్రాలు" },
      swatches: [
        { name: "Kumkum", hex: "#A82026" },
        { name: "Sandalwood", hex: "#D6B278" },
        { name: "Temple Gold", hex: "#C89B3C" },
      ],
      accentHex: "#A82026",
    },
    {
      id: "alaka",
      period: "evening",
      timeEn: "7:00 pm",
      timeTe: "రాత్రి గం॥ 7:00",
      title: { en: "Alaka Sambaram", te: "అలక సంబరం" },
      description: {
        en: "The playful pre-wedding ritual, to nadaswaram and dolu.",
        te: "సన్నాయి, డోలు మేళతాళాలతో సాంప్రదాయ అలక సంబరం.",
      },
      overlapNote: {
        en: "Followed seamlessly by Reception; Dinner is open simultaneously.",
        te: "దీనితో పాటు విందు మరియు తదుపరి రిసెప్షన్ కొనసాగుతాయి.",
      },
      venue: { en: "Hari Convention Hall — Main Mandapam", te: "హరి కన్వెన్షన్స్ — ప్రధాన మండపం" },
      venueShort: { en: "Convention Hall", te: "హరి కన్వెన్షన్స్" },
      mapsUrl: "https://maps.app.goo.gl/HV4cijtu8xmFe67q6?g_st=aw",
      dressCode: { en: "Festive crimson & gold", te: "ఎరుపు మరియు బంగారు జరీ" },
      swatches: [
        { name: "Crimson", hex: "#9E1B32" },
        { name: "Antique Brass", hex: "#B8923A" },
        { name: "Deep Indigo", hex: "#14224A" },
      ],
      accentHex: "#9E1B32",
    },
    {
      id: "dinner",
      period: "evening",
      timeEn: "7:00 pm · onwards",
      timeTe: "రాత్రి గం॥ 7:00 నుండి",
      title: { en: "Dinner", te: "విందు" },
      description: {
        en: "Traditional Andhra wedding feast served throughout the evening.",
        te: "సాయంత్రం నుండి నిరంతరాయంగా సాంప్రదాయ విందు భోజనం.",
      },
      overlapNote: {
        en: "Dinner served continuously alongside Alaka Sambaram & Reception.",
        te: "అలక సంబరం & రిసెప్షన్ సమయాల్లో భోజనశాలలో విందు అందుబాటులో ఉంటుంది.",
      },
      venue: { en: "Hari Convention Hall — Dining Mandapam", te: "హరి కన్వెన్షన్స్ — భోజనశాల" },
      venueShort: { en: "Dining Hall", te: "భోజనశాల" },
      mapsUrl: "https://maps.app.goo.gl/HV4cijtu8xmFe67q6?g_st=aw",
      dressCode: { en: "Evening festive attire", te: "సాయంత్రపు వేడుక వస్త్రధారణ" },
      swatches: [
        { name: "Banana Leaf", hex: "#3B6E3A" },
        { name: "Ghee Gold", hex: "#E5B94C" },
        { name: "Warm Bronze", hex: "#8B5E34" },
      ],
      accentHex: "#3B6E3A",
    },
    {
      id: "reception",
      period: "evening",
      timeEn: "8:00 pm",
      timeTe: "రాత్రి గం॥ 8:00",
      title: { en: "Reception", te: "రిసెప్షన్" },
      description: {
        en: "Your wishes and photographs with the couple, on stage.",
        te: "నూతన వధూవరులకు వేదికపై శుభాశీస్సులు అందజేయు వేడుక.",
      },
      overlapNote: {
        en: "Guests may dine before or after greeting the couple on stage.",
        te: "వేదికపై ఆశీర్వదించిన తర్వాత లేదా ముందుగా విందు స్వీకరించవచ్చు.",
      },
      venue: { en: "Hari Convention Hall — Main Stage", te: "హరి కన్వెన్షన్స్ — ప్రధాన వేదిక" },
      venueShort: { en: "Main Stage", te: "ప్రధాన వేదిక" },
      mapsUrl: "https://maps.app.goo.gl/HV4cijtu8xmFe67q6?g_st=aw",
      dressCode: { en: "Evening silk or formal", te: "రిసెప్షన్ పట్టు లేదా ఫార్మల్" },
      swatches: [
        { name: "Peacock Teal", hex: "#14616A" },
        { name: "Champagne", hex: "#DFC388" },
        { name: "Midnight", hex: "#0A1430" },
      ],
      accentHex: "#14616A",
    },
    {
      id: "muhurtham",
      period: "night",
      timeEn: "Sat 19 Dec · 3:44 am",
      timeTe: "శని 19 డిసెం · తె॥ 03:44",
      title: { en: "Sumuhurtham", te: "వివాహ సుముహూర్తం" },
      description: {
        en: "Early hours of Saturday, 19 December (after Friday night) · Revathi Nakshatram, Thula Lagnam.",
        te: "శుక్రవారం రాత్రి దాటిన తర్వాత శనివారం తెల్లవారుజామున (19-12-2026) · రేవతి నక్షత్రయుత తులా లగ్నమందు.",
      },
      venue: { en: "Hari Convention Hall — Kalyana Mandapam", te: "హరి కన్వెన్షన్స్ — కళ్యాణ మండపం" },
      venueShort: { en: "Kalyana Mandapam", te: "కళ్యాణ మండపం" },
      mapsUrl: "https://maps.app.goo.gl/HV4cijtu8xmFe67q6?g_st=aw",
      dressCode: { en: "Traditional Kanjeevaram & Pancha", te: "సంప్రదాయ కంచి పట్టు & పంచె" },
      swatches: [
        { name: "Kanjeevaram Gold", hex: "#D4AF37" },
        { name: "Mangala Vermilion", hex: "#C2272D" },
        { name: "Jasmine", hex: "#FAF5E8" },
      ],
      accentHex: "#D4AF37",
      isMuhurtham: true,
    },
  ] as ProgrammeEvent[],
  promises: [
    {
      id: "haldi-glow",
      title: { en: "Haldi & Mangala Snanam", te: "హల్దీ · మంగళ స్నానం" },
      caption: {
        en: "Blessed with turmeric, sandalwood, and the laughter of family.",
        te: "పసుపు, గంధం, కుటుంబ సభ్యుల ఆశీర్వాదాలతో శుభారంభం.",
      },
      accent: "#E6A817",
    },
    {
      id: "sacred-vow",
      title: { en: "The Promise", te: "పవిత్ర వాగ్దానం" },
      caption: {
        en: "Two families uniting in grace — Talasu & Lade.",
        te: "తాళాసు మరియు లాడె కుటుంబాల మంగళకర కలయిక.",
      },
      accent: "#A82026",
    },
    {
      id: "sumuhurtham",
      title: { en: "Three Knots at 3:44 AM", te: "ముహూర్త వేళ · మూడు ముళ్ళు" },
      caption: {
        en: "Under Revathi Nakshatram and Thula Lagnam, one sacred bond.",
        te: "రేవతి నక్షత్రయుత తులా లగ్నమందు ఏడడుగుల అనుబంధం.",
      },
      accent: "#D9BC77",
    },
    {
      id: "reception-night",
      title: { en: "Evening of Blessings", te: "శుభాశీస్సుల సాయంత్రం" },
      caption: {
        en: "Warmth, music, and cherished memories at Hari Convention Hall.",
        te: "హరి కన్వెన్షన్స్‌లో సంగీతం, ఆప్యాయత మరియు మధుర జ్ఞాపకాలు.",
      },
      accent: "#14616A",
    },
  ],
};
