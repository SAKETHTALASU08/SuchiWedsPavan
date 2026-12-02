export type Lang = "en" | "te";

export interface BilingualText {
  en: string;
  te: string;
}

export interface ProgrammeEvent {
  id: string;
  timeEn: string;
  timeTe: string;
  title: BilingualText;
  description: BilingualText;
  venue: BilingualText;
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

export const CHAPTERS: ChapterMeta[] = [
  { id: "ch-portrait", numeral: "I", label: { en: "Arrival", te: "ఆహ్వానం" } },
  { id: "ch-subhalekha", numeral: "II", label: { en: "Subhalekha", te: "శుభలేఖ" } },
  { id: "ch-muhurtham", numeral: "III", label: { en: "Sumuhurtham", te: "సుముహూర్తం" } },
  { id: "ch-programme", numeral: "IV", label: { en: "Programme", te: "వేడుకలు" } },
  { id: "ch-promise", numeral: "V", label: { en: "Sacred Promise", te: "వాగ్దానం" } },
  { id: "ch-akshintalu", numeral: "VI", label: { en: "Akshintalu", te: "అక్షింతలు" } },
  { id: "ch-venue", numeral: "VII", label: { en: "Venue & Blessing", te: "కళ్యాణవేదిక" } },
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
    en: "Friday, 18 December 2026 · Hari Convention Hall, Nimmada Junction",
    te: "శుక్రవారం, 18 డిసెంబర్ 2026 · హరి కన్వెన్షన్స్, నిమ్మాడ జంక్షన్",
  },
  panchangam: {
    en: "on Friday, the 18th of December 2026, at 3:44 in the early hours of Saturday — Revathi Nakshatram, Thula Lagnam —",
    te: "స్వస్తిశ్రీ చాంద్రమాన శ్రీ పరాభవ నామ సం॥ మార్గశిర మాస శుద్ధ నవమి తత్కాల దశమి అనగా తే 18-12-2026 ది శుక్రవారం రాత్రి గం॥ 03-44 ని॥లకు (తె॥ స్థిరవారం) రేవతి నక్షత్రయుత తులా లగ్నమందు.",
  },
  muhurtham: {
    isoStart: "2026-12-19T03:44:00+05:30",
    isoEnd: "2026-12-19T05:30:00+05:30",
    timeDisplay: "3:44",
    ampm: "am",
    when: {
      en: "Friday night, 18 December 2026 — the early hours of Saturday",
      te: "శుక్రవారం రాత్రి, 18 డిసెంబర్ 2026 — తెల్లవారుజామున (తె॥ శనివారం)",
    },
    nakshatram: {
      en: "Revathi Nakshatram · Thula Lagnam",
      te: "రేవతి నక్షత్రం · తులా లగ్నం",
    },
    skyNote: {
      en: "That night the moon, two-thirds full, travels through Revathi — the bride’s nakshatram — and sets in the west a little after one. The sky above is as it will stand at nine that evening.",
      te: "ఆ రాత్రి మూడింట రెండు వంతులు నిండిన చంద్రుడు రేవతి నక్షత్రంలో సంచరిస్తూ, ఒంటిగంట దాటాక పడమట అస్తమిస్తాడు. పైన కనిపించేది ఆ సాయంత్రం తొమ్మిది గంటల ఆకాశం.",
    },
    medallions: [
      { label: { en: "Date", te: "తేదీ" }, value: { en: "18 Dec 2026", te: "18 డిసెం 2026" } },
      { label: { en: "Muhurtham", te: "ముహూర్తం" }, value: { en: "3:44 AM", te: "తె॥ 3:44" } },
      { label: { en: "Nakshatram", te: "నక్షత్రం" }, value: { en: "Revathi", te: "రేవతి" } },
      { label: { en: "Lagnam", te: "లగ్నం" }, value: { en: "Thula", te: "తుల" } },
      { label: { en: "Venue", te: "వేదిక" }, value: { en: "Nimmada Jn", te: "నిమ్మాడ జం." } },
    ],
  },
  venue: {
    name: { en: "Hari Convention Hall", te: "హరి కన్వెన్షన్స్" },
    place: { en: "Nimmada Junction", te: "నిమ్మాడ జంక్షన్" },
    mapsUrl: "https://maps.app.goo.gl/HV4cijtu8xmFe67q6?g_st=aw",
    embedUrl:
      "https://maps.google.com/maps?q=Hari%20Convention%20Hall%20Nimmada%20Junction&t=&z=14&ie=UTF8&iwloc=&output=embed",
    calendarUrl:
      "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Suchita+%26+Pavan+Kalyan+Wedding+Celebrations&dates=20261218T090000/20261219T060000&ctz=Asia/Kolkata&details=Wedding+Celebrations+of+Suchita+%26+Pavan+Kalyan+at+Hari+Convention+Hall,+Nimmada+Junction.%0A%0A-+Haldi:+18th+Dec,+9:00+AM%0A-+Ammavari+Temple+Visit:+18th+Dec,+11:00+AM%0A-+Alaka+Sambaram:+18th+Dec,+7:00+PM%0A-+Dinner:+18th+Dec,+7:00+PM+onwards%0A-+Reception:+18th+Dec,+8:00+PM%0A-+Marriage+Sumuhurtham:+Early+hours+of+Saturday+(19th+Dec)+at+3:44+AM+(Revathi+Nakshatram,+Thula+Lagnam)&location=Hari+Convention+Hall,+Nimmada+Junction",
  },
  cordial: {
    hosts: {
      en: "Smt. & Sri Talasu Hari Prasad – Sudha Rani",
      te: "శ్రీమతి & శ్రీ తాళాసు హరిప్రసాద్ – సుధారాణి దంపతులు",
    },
    address: {
      en: "Palasa · Srikakulam District",
      te: "పలాస · శ్రీకాకుళం జిల్లా",
    },
    compliments: {
      en: "with the best compliments from near & dear",
      te: "బంధుమిత్రుల అభినందనలతో…",
    },
    closingQuote: {
      en: "Please join us as Suchita and Pavan take their seven sacred steps into a lifetime of togetherness. Your presence and blessings will make this auspicious day truly special for us.",
      te: "కావున తామంతా విచ్చేసి ముత్యాల పందిరిలో వేద మంత్రాల సాక్షిగా మూడు ముళ్ళ బంధంతో ఏడడుగుల అనుబంధంతో “ధర్మేచ, అర్థేచ, కామేచ, మోక్షేచ, నాతిచరామి” అను పవిత్ర పెళ్లి మంత్రాల నడుమ ఒక్కటయ్యే నూతన వధూవరులను మీ చల్లని మనస్సుతో ఆశీర్వదించి మా ఆతిథ్యం స్వీకరించ ప్రార్థన…",
    },
    kanukaTe: [
      "కావున రావాలి తప్పక,",
      "కల్పించుకోవాలి తీరిక,",
      "అదే మాకు గొప్ప కానుక.",
    ],
    colophon: {
      en: "Chy. La. Sow. Suchita & Chy. Pavan Kalyan · 18 December 2026 · Hari Convention Hall, Nimmada Junction",
      te: "చి॥ల॥సౌ॥ సుచిత & చి॥ పవన్ కళ్యాణ్ · 18-12-2026 · హరి కన్వెన్షన్స్, నిమ్మాడ జంక్షన్",
    },
  },
  programme: [
    {
      id: "haldi",
      timeEn: "9:00 am",
      timeTe: "ఉదయం గం॥ 9:00",
      title: { en: "Haldi", te: "హల్దీ · మంగళ స్నానం" },
      description: {
        en: "Turmeric, marigold showers and the first blessings of the wedding morning.",
        te: "పసుపు, కుంకుమలు మరియు బంతిపూల జల్లులతో మంగళ స్నాన వేడుక.",
      },
      venue: { en: "Hari Convention Hall Courtyard", te: "హరి కన్వెన్షన్స్ ప్రాంగణం" },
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
      timeEn: "11:00 am",
      timeTe: "ఉదయం గం॥ 11:00",
      title: { en: "Ammavari Temple", te: "అమ్మవారి ఆలయ దర్శనం" },
      description: {
        en: "Seeking the goddess’s blessings with family.",
        te: "కుటుంబ సమేతంగా ఇష్టదైవ అమ్మవారి ఆలయ దర్శనం మరియు ప్రత్యేక పూజ.",
      },
      venue: { en: "Sri Ammavari Temple", te: "శ్రీ అమ్మవారి ఆలయం" },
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
      timeEn: "7:00 pm",
      timeTe: "రాత్రి గం॥ 7:00",
      title: { en: "Alaka Sambaram", te: "అలక సంబరం" },
      description: {
        en: "The playful pre-wedding ritual, to nadaswaram and dolu.",
        te: "సన్నాయి, డోలు మేళతాళాలతో సాంప్రదాయ అలక సంబరం.",
      },
      venue: { en: "Hari Convention Hall", te: "హరి కన్వెన్షన్స్" },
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
      timeEn: "7:00 pm · onwards",
      timeTe: "రాత్రి గం॥ 7:00 నుండి",
      title: { en: "Dinner", te: "విందు" },
      description: {
        en: "Traditional wedding feast at the marriage venue.",
        te: "కళ్యాణవేదిక (హరి కన్వెన్షన్స్) వద్ద సాంప్రదాయ విందు భోజనం.",
      },
      venue: { en: "Dining Mandapam, Hari Convention Hall", te: "భోజనశాల, హరి కన్వెన్షన్స్" },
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
      timeEn: "8:00 pm",
      timeTe: "రాత్రి గం॥ 8:00",
      title: { en: "Reception", te: "రిసెప్షన్" },
      description: {
        en: "Your wishes for the couple, on stage.",
        te: "నూతన వధూవరులకు వేదికపై శుభాశీస్సులు అందజేయు వేడుక.",
      },
      venue: { en: "Main Stage, Hari Convention Hall", te: "ప్రధాన వేదిక, హరి కన్వెన్షన్స్" },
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
      timeEn: "3:44 am",
      timeTe: "రాత్రి గం॥ 03:44",
      title: { en: "Sumuhurtham", te: "వివాహ సుముహూర్తం" },
      description: {
        en: "Early hours of Saturday, 19 December · Revathi Nakshatram, Thula Lagnam.",
        te: "తె॥ శనివారం (19-12-2026) · రేవతి నక్షత్రయుత తులా లగ్నమందు.",
      },
      venue: { en: "Kalyana Mandapam, Hari Convention Hall", te: "కళ్యాణ మండపం, హరి కన్వెన్షన్స్" },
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
