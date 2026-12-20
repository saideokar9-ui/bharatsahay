export type Lang = "en" | "mr";

export type CategoryId =
  | "all"
  | "startups"
  | "business"
  | "agriculture"
  | "education"
  | "health"
  | "housing"
  | "banking"
  | "women"
  | "skills"
  | "energy"
  | "welfare";

export type IndiaScheme = {
  slug: string;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  category: Exclude<CategoryId, "all">;
  level: "Central" | "State";
  state: string;
  benefit: string;
  officialUrl: string;
  documents: { id: string; en: string; mr: string }[];
  rejectionReasons: Record<Lang, string[]>;
};

export const CATEGORIES: { id: CategoryId; en: string; mr: string }[] = [
  { id: "all", en: "All Categories", mr: "सर्व श्रेणी" },
  { id: "startups", en: "Startups & Innovation", mr: "स्टार्टअप्स आणि इनोव्हेशन" },
  { id: "business", en: "Business & MSME", mr: "व्यवसाय व MSME" },
  { id: "agriculture", en: "Agriculture & Rural", mr: "शेती व ग्रामीण" },
  { id: "education", en: "Education & Scholarships", mr: "शिक्षण व शिष्यवृत्ती" },
  { id: "health", en: "Health & Insurance", mr: "आरोग्य व विमा" },
  { id: "housing", en: "Housing & Shelter", mr: "घरकुल योजना" },
  { id: "banking", en: "Banking & Pension", mr: "बँकिंग व पेन्शन" },
  { id: "women", en: "Women & Child", mr: "महिला व बाल विकास" },
  { id: "skills", en: "Skills & Employment", mr: "कौशल्य व रोजगार" },
  { id: "energy", en: "Energy & Solar", mr: "ऊर्जा व सोलर" },
  { id: "welfare", en: "Social Welfare", mr: "सामाजिक कल्याण" },
];

export const STATES = [
  "All India",
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Jammu & Kashmir", "Ladakh", "Puducherry", "Chandigarh",
];

export const INDIA_SCHEMES: IndiaScheme[] = [
  // --- STARTUPS & INNOVATION ---
  {
    slug: "dpiit-startup-india",
    title: { en: "DPIIT Startup India Recognition (2026 Rules)", mr: "DPIIT स्टार्टअप इंडिया नोंदणी (२०२६ नियम)" },
    subtitle: { en: "Tax exemption (80-IAC), fast-track patents, self-certification & easier public procurement. Turnover limit up to ₹200 Cr (₹300 Cr for Deep Tech).", mr: "कर सवलत (80-IAC), पेटंट सवलत आणि सरकारी निविदांमध्ये प्राधान्य. उलाढाल मर्यादा ₹२०० कोटी (डीप-टेकसाठी ₹३०० कोटी)." },
    category: "startups",
    level: "Central",
    state: "All India",
    benefit: "80-IAC Tax Exemption + IPR",
    officialUrl: "https://www.startupindia.gov.in/",
    documents: [
      { id: "coi", en: "Certificate of Incorporation (Pvt Ltd / LLP / Partnership / Cooperative)", mr: "कंपनी नोंदणी प्रमाणपत्र" },
      { id: "pitch", en: "Pitch Deck / Brief note on Innovation & Scalability", mr: "पिच डेक / नाविन्यपूर्ण व्यवसायाची माहिती" },
      { id: "pan", en: "Company PAN Card", mr: "कंपनी पॅन कार्ड" },
    ],
    rejectionReasons: {
      en: ["Entity formed by splitting up or reconstructing an existing business.", "Application lacks clear explanation of innovation or scalability."],
      mr: ["जुन्या व्यवसायाचे विभाजन करून नवीन कंपनी स्थापन करणे.", "व्यवसायात नाविन्यपूर्ण कल्पना स्पष्ट नसणे."],
    },
  },
  {
    slug: "startup-india-seed-fund",
    title: { en: "Startup India Seed Fund Scheme (SISFS)", mr: "स्टार्टअप इंडिया सीड फंड योजना (SISFS)" },
    subtitle: { en: "Early-stage financial assistance for proof of concept, prototype development, product trials & market entry via incubators.", mr: "प्रोटोटाइप विकास, चाचणी आणि मार्केट एन्ट्रीसाठी सुरुवातीचे भांडवल व अनुदान." },
    category: "startups",
    level: "Central",
    state: "All India",
    benefit: "Seed Grant / Debt Support",
    officialUrl: "https://seedfund.startupindia.gov.in/",
    documents: [
      { id: "dpiit", en: "DPIIT Recognition Certificate", mr: "DPIIT मान्यता प्रमाणपत्र" },
      { id: "deck", en: "Pitch Deck & Fund Utilization Plan", mr: "पिच डेक आणि निधी वापर योजना" },
      { id: "bank", en: "Company Current Bank Account", mr: "कंपनीचे चालू बँक खाते" },
    ],
    rejectionReasons: {
      en: ["Startup older than eligible incorporation window.", "Already received significant monetary support under other Central schemes."],
      mr: ["स्टार्टअप नोंदणीला विहित मर्यादेपेक्षा जास्त कालावधी होणे.", "आधीच इतर केंद्रीय योजनांतून मोठी मदत घेतलेली असणे."],
    },
  },
  {
    slug: "nidhi-prayas",
    title: { en: "DST NIDHI PRAYAS 2.0", mr: "DST निधी प्रयास २.० (NIDHI PRAYAS)" },
    subtitle: { en: "Prototype grant support for young innovators and early-stage tech founders to convert ideas into working models.", mr: "तरुण इनोव्हेटर्स आणि टेक फाउंडर्ससाठी वर्किंग मॉडेल/प्रोटोटाइप बनवण्याकरिता अनुदान." },
    category: "startups",
    level: "Central",
    state: "All India",
    benefit: "Prototype Grant Support",
    officialUrl: "https://nidhi.dst.gov.in/",
    documents: [
      { id: "id", en: "Applicant ID & Age Proof", mr: "ओळखपत्र आणि वयाचा पुरावा" },
      { id: "proposal", en: "Technical Prototype Proposal", mr: "प्रोटोटाइप तांत्रिक प्रस्ताव" },
    ],
    rejectionReasons: {
      en: ["Pure software/IT idea without hardware or deep-tech prototyping scope.", "Incomplete budget breakdown."],
      mr: ["प्रोटोटाइप प्रस्तावात तांत्रिक किंवा खर्चाचा तपशील अपुरा असणे."],
    },
  },
  {
    slug: "prism-innovation",
    title: { en: "PRISM (DSIR) Innovation Grant", mr: "प्रिझम (PRISM) इनोव्हेशन अनुदान योजना" },
    subtitle: { en: "Financial support up to ₹20 lakh for individuals, startups & MSMEs for working models, testing, patenting & tech transfer.", mr: "वैयक्तिक संशोधक, स्टार्टअप्स आणि MSME ना वर्किंग मॉडेल, पेटंट आणि चाचणीसाठी ₹२० लाखांपर्यंत मदत." },
    category: "startups",
    level: "Central",
    state: "All India",
    benefit: "Up to ₹20 Lakh Grant",
    officialUrl: "https://www.myscheme.gov.in/search/category/Business%20&%20Entrepreneurship",
    documents: [
      { id: "id", en: "Indian Citizenship / ID Proof", mr: "भारतीय नागरिकत्व / आधार कार्ड" },
      { id: "project", en: "Detailed Innovation & Patent Report", mr: "इनोव्हेशन आणि पेटंट अहवाल" },
    ],
    rejectionReasons: {
      en: ["Idea lacks novelty compared to existing market products.", "Missing partner institution / incubator endorsement."],
      mr: ["कल्पना आधीपासून बाजारात उपलब्ध असणे."],
    },
  },
  {
    slug: "ffs-2-startup-india",
    title: { en: "Fund of Funds for Startups 2.0 (FFS 2.0)", mr: "फंड ऑफ फंड्स फॉर स्टार्टअप्स २.०" },
    subtitle: { en: "Government-backed venture capital fund of funds boosting equity investments into Indian startups and deep-tech ventures.", mr: "भारतीय स्टार्टअप्स आणि डीप-टेक व्यवसायांमध्ये गुंतवणूक वाढवण्यासाठी सरकारचा फंड ऑफ फंड्स." },
    category: "startups",
    level: "Central",
    state: "All India",
    benefit: "VC Equity Ecosystem Fund",
    officialUrl: "https://www.dpiit.gov.in/offerings/initiative/details/startup-india-initiative-and-related-schemes-1gTM1ETMtQWa",
    documents: [
      { id: "dpiit", en: "DPIIT Recognition", mr: "DPIIT मान्यता" },
      { id: "pitch", en: "Investor Pitch Deck & Financials", mr: "इन्व्हेस्टर पिच डेक व आर्थिक विवरण" },
    ],
    rejectionReasons: {
      en: ["Applying directly to DPIIT instead of SEBI-registered AIFs/VCs."],
      mr: ["SEBI नोंदणीकृत फंडऐवजी थेट अर्ज करणे."],
    },
  },

  // --- BUSINESS & MSME ---
  {
    slug: "pmegp-business",
    title: { en: "PMEGP (Prime Minister's Employment Generation Programme)", mr: "पीएमईजीपी (PMEGP) स्वयंरोजगार कर्ज व सबसिडी" },
    subtitle: { en: "Flagship credit-linked subsidy for first-generation entrepreneurs setting up new micro-enterprises in rural or urban India.", mr: "ग्रामीण व शहरी भागात नवीन व्यवसाय सुरू करणाऱ्या पहिल्या पिढीतील उद्योजकांसाठी सबसिडीयुक्त कर्ज." },
    category: "business",
    level: "Central",
    state: "All India",
    benefit: "Bank Loan + Capital Subsidy",
    officialUrl: "https://www.kviconline.gov.in/pmegpeportal/",
    documents: [
      { id: "aadhaar", en: "Aadhaar & PAN Card", mr: "आधार व पॅन कार्ड" },
      { id: "dpr", en: "Detailed Project Report (DPR)", mr: "सविस्तर प्रकल्प अहवाल (DPR)" },
      { id: "edu", en: "Education / Caste / Rural Certificate (if applicable)", mr: "शैक्षणिक / जात / ग्रामीण दाखला" },
    ],
    rejectionReasons: {
      en: ["Incomplete DPR or unrealistic cost projections.", "Existing business applying instead of a new unit."],
      mr: ["अपुरा प्रकल्प अहवाल (DPR).", "जुना व्यवसाय असताना नवीन म्हणून अर्ज करणे."],
    },
  },
  {
    slug: "cgtmse-loan",
    title: { en: "CGTMSE Collateral-Free Business Credit", mr: "CGTMSE तारणमुक्त व्यवसाय कर्ज हमी योजना" },
    subtitle: { en: "Government-backed credit guarantee enabling Micro & Small Enterprises to get bank loans without pledging collateral.", mr: "सूक्ष्म व लघु उद्योगांना कोणतेही तारण न देता बँकेतून कर्ज मिळवून देणारी हमी योजना." },
    category: "business",
    level: "Central",
    state: "All India",
    benefit: "Collateral-Free Guarantee",
    officialUrl: "https://www.msme.gov.in/offerings",
    documents: [
      { id: "udyam", en: "Udyam Registration Certificate", mr: "उद्यम नोंदणी प्रमाणपत्र" },
      { id: "kyc", en: "Business & Promoter KYC", mr: "व्यवसाय व मालकाचे KYC" },
      { id: "fin", en: "Project Report / Bank Statements", mr: "प्रकल्प अहवाल / बँक स्टेटमेंट" },
    ],
    rejectionReasons: {
      en: ["Missing valid Udyam registration.", "Poor credit history (CIBIL) of promoters."],
      mr: ["वैध उद्यम नोंदणी नसणे.", "कमी सिबिल (CIBIL) स्कोर."],
    },
  },
  {
    slug: "pm-vishwakarma",
    title: { en: "PM Vishwakarma Yojana", mr: "पीएम विश्वकर्मा योजना" },
    subtitle: { en: "Skill training, toolkit support & collateral-free loans for traditional artisans and craftspeople.", mr: "पारंपारिक कारागिरांसाठी प्रशिक्षण, टूलकिट आणि कमी व्याजात कर्ज." },
    category: "business",
    level: "Central",
    state: "All India",
    benefit: "Toolkit + Up to ₹3L Loan",
    officialUrl: "https://pmvishwakarma.gov.in/",
    documents: [
      { id: "aadhaar", en: "Aadhaar Card & Mobile Number", mr: "आधार कार्ड व मोबाईल क्रमांक" },
      { id: "bank", en: "Bank Passbook", mr: "बँक पासबुक" },
      { id: "ration", en: "Ration Card", mr: "रेशन कार्ड" },
    ],
    rejectionReasons: {
      en: ["Already availed PMEGP/Mudra/SVANidhi loan in last 5 years.", "Applicant below 18 years of age."],
      mr: ["मागील ५ वर्षांत तत्सम कर्ज घेतलेले असणे.", "वय १८ वर्षांपेक्षा कमी असणे."],
    },
  },
  {
    slug: "msme-pms-marketing",
    title: { en: "MSME Procurement & Marketing Support (PMS)", mr: "MSME खरेदी आणि विपणन सहाय्य योजना (PMS)" },
    subtitle: { en: "Financial assistance for MSMEs to attend trade fairs, exhibitions, buyer-seller meets, and market products domestically.", mr: "व्यापार मेळावे, प्रदर्शने आणि उत्पादनांच्या मार्केटिंगसाठी MSME ना आर्थिक मदत." },
    category: "business",
    level: "Central",
    state: "All India",
    benefit: "Exhibition & Marketing Aid",
    officialUrl: "https://www.msme.gov.in/offerings",
    documents: [
      { id: "udyam", en: "Udyam Registration Certificate", mr: "उद्यम नोंदणी प्रमाणपत्र" },
      { id: "event", en: "Trade Fair / Exhibition Brochure & Invoice", mr: "प्रदर्शनाचे माहितीपत्रक व बिल" },
    ],
    rejectionReasons: {
      en: ["Event not approved under MSME PMS guidelines."],
      mr: ["निवडलेला कार्यक्रम PMS यादीत मंजूर नसणे."],
    },
  },
  {
    slug: "msme-international-cooperation",
    title: { en: "MSME International Cooperation (IC) Scheme", mr: "MSME आंतरराष्ट्रीय सहकार्य (IC) योजना" },
    subtitle: { en: "Support for Indian MSMEs to participate in international exhibitions, trade fairs & global tech collaborations.", mr: "आंतरराष्ट्रीय प्रदर्शने आणि जागतिक बाजारपेठेत सहभागी होण्यासाठी MSME ना सहाय्य." },
    category: "business",
    level: "Central",
    state: "All India",
    benefit: "Global Exhibition Support",
    officialUrl: "https://www.msme.gov.in/offerings",
    documents: [
      { id: "udyam", en: "Udyam Registration Certificate", mr: "उद्यम नोंदणी प्रमाणपत्र" },
      { id: "iec", en: "Import-Export Code (if exporting)", mr: "आयात-निर्यात कोड (IEC)" },
    ],
    rejectionReasons: {
      en: ["Late submission after international event commencement."],
      mr: ["कार्यक्रम सुरू झाल्यानंतर उशिरा अर्ज करणे."],
    },
  },
  {
    slug: "odop-one-district-one-product",
    title: { en: "One District One Product (ODOP)", mr: "एक जिल्हा एक उत्पादन (ODOP)" },
    subtitle: { en: "Promotes local products across every Indian district with branding, e-commerce, and export market support.", mr: "प्रत्येक जिल्ह्यातील स्थानिक उत्पादनांना ब्रँडिंग आणि जागतिक बाजारपेठ देणारी योजना." },
    category: "business",
    level: "Central",
    state: "All India",
    benefit: "Branding & Market Access",
    officialUrl: "https://www.myscheme.gov.in/search/category/Business%20&%20Entrepreneurship",
    documents: [
      { id: "udyam", en: "Business / Udyam Registration", mr: "व्यवसाय / उद्यम नोंदणी" },
      { id: "product", en: "District Product Origin Details", mr: "उत्पादनाचा तपशील" },
    ],
    rejectionReasons: {
      en: ["Product does not match the district's notified ODOP category."],
      mr: ["उत्पादन जिल्ह्याच्या ODOP यादीत नसणे."],
    },
  },
  {
    slug: "pm-vikas-minority",
    title: { en: "PM VIKAS (Pradhan Mantri Virasat Ka Samvardhan)", mr: "पीएम विकास (PM VIKAS) कौशल्य व उद्योजकता" },
    subtitle: { en: "Skilling, women entrepreneurship, leadership training & education support for notified minority communities.", mr: "अल्पसंख्याक समुदायांसाठी कौशल्य प्रशिक्षण, महिला उद्योजकता आणि शिक्षण सहाय्य." },
    category: "skills",
    level: "Central",
    state: "All India",
    benefit: "Skilling + Entrepreneurship",
    officialUrl: "https://www.myscheme.gov.in/search/category/Business%20&%20Entrepreneurship",
    documents: [
      { id: "aadhaar", en: "Aadhaar Card", mr: "आधार कार्ड" },
      { id: "cert", en: "Self-Declaration / Minority Community Proof", mr: "अल्पसंख्याक प्रमाणपत्र" },
    ],
    rejectionReasons: {
      en: ["Applicant outside target community or age criteria."],
      mr: ["पात्रता किंवा वयोमर्यादा पूर्ण न होणे."],
    },
  },

  // --- AGRICULTURE ---
  {
    slug: "pm-kisan",
    title: { en: "PM-KISAN Samman Nidhi", mr: "पीएम-किसान सन्मान निधी" },
    subtitle: { en: "Income support of ₹6,000/year for eligible landholding farmer families.", mr: "पात्र शेतकरी कुटुंबांना दरवर्षी ₹६,००० आर्थिक मदत." },
    category: "agriculture",
    level: "Central",
    state: "All India",
    benefit: "₹6,000 / year",
    officialUrl: "https://pmkisan.gov.in/",
    documents: [
      { id: "aadhaar", en: "Aadhaar Card (e-KYC completed)", mr: "आधार कार्ड (e-KYC पूर्ण)" },
      { id: "land", en: "Land Ownership Record (7/12, Khatauni, etc.)", mr: "जमिनीचा उतारा (७/१२ किंवा खतौनी)" },
      { id: "bank", en: "Aadhaar-seeded Bank Account (NPCI linked)", mr: "आधार लिंक बँक खाते (NPCI)" },
    ],
    rejectionReasons: {
      en: ["e-KYC not completed on portal.", "Bank account not seeded with Aadhaar/NPCI."],
      mr: ["पोर्टलवर e-KYC पूर्ण नसणे.", "बँक खाते आधार/NPCI लिंक नसणे."],
    },
  },
  {
    slug: "pm-fasal-bima",
    title: { en: "PM Fasal Bima Yojana (PMFBY)", mr: "पीएम फसल विमा योजना" },
    subtitle: { en: "Affordable crop insurance against natural calamities and pests.", mr: "नैसर्गिक आपत्तींपासून पिकांचे संरक्षण करणारा विमा." },
    category: "agriculture",
    level: "Central",
    state: "All India",
    benefit: "Crop Loss Coverage",
    officialUrl: "https://pmfby.gov.in/",
    documents: [
      { id: "land", en: "Land Record (7/12) & Sowing Certificate", mr: "७/१२ उतारा आणि पीक पेरा" },
      { id: "aadhaar", en: "Aadhaar Card", mr: "आधार कार्ड" },
      { id: "bank", en: "Bank Passbook", mr: "बँक पासबुक" },
    ],
    rejectionReasons: {
      en: ["Missed state cut-off date for Kharif/Rabi season.", "Crop not notified for the village/taluka."],
      mr: ["अर्जाची अंतिम तारीख उलटून जाणे.", "गावासाठी ते पीक अधिसूचित नसणे."],
    },
  },
  {
    slug: "gobardhan-organic-fertilizer",
    title: { en: "GOBARdhan Market Development Assistance", mr: "गोबरधन सेंद्रिय खत अनुदान योजना" },
    subtitle: { en: "₹1,500 per Metric Tonne assistance for organic fertilizers produced at Bio-Gas & CBG plants.", mr: "बायो-गॅस आणि सीबीजी प्रकल्पातील सेंद्रिय खतासाठी प्रति टन ₹१,५०० मदत." },
    category: "agriculture",
    level: "Central",
    state: "All India",
    benefit: "₹1,500 / Metric Tonne",
    officialUrl: "https://www.myscheme.gov.in/search/category/Business%20&%20Entrepreneurship",
    documents: [
      { id: "reg", en: "Bio-Gas / CBG Plant Registration", mr: "बायो-गॅस / सीबीजी प्रकल्प नोंदणी" },
      { id: "sales", en: "Verified Fertilizer Production & Sales Records", mr: "उत्पादन व विक्री नोंदी" },
    ],
    rejectionReasons: {
      en: ["Facility not registered on the official GOBARdhan portal."],
      mr: ["प्रकल्प गोबरधन पोर्टलवर नोंदणीकृत नसणे."],
    },
  },

  // --- HEALTH, ENERGY, HOUSING, EDUCATION, WOMEN, BANKING, WELFARE ---
  {
    slug: "pm-jay-ayushman-bharat",
    title: { en: "Ayushman Bharat (PM-JAY)", mr: "आयुष्मान भारत (PM-JAY)" },
    subtitle: { en: "Health insurance cover of up to ₹5 lakh per eligible family per year.", mr: "पात्र कुटुंबांना दरवर्षी ₹५ लाखांपर्यंत मोफत उपचार विमा." },
    category: "health",
    level: "Central",
    state: "All India",
    benefit: "Up to ₹5 Lakh / year",
    officialUrl: "https://pmjay.gov.in/",
    documents: [
      { id: "aadhaar", en: "Aadhaar Card of family members", mr: "कुटुंबातील सदस्यांचे आधार कार्ड" },
      { id: "ration", en: "Ration Card / NFSA Family ID", mr: "रेशन कार्ड" },
    ],
    rejectionReasons: {
      en: ["Family not listed in eligible database.", "Name mismatch between Ration Card and Aadhaar."],
      mr: ["पात्र यादीत नाव नसणे.", "नावाच्या स्पेलिंगमध्ये तफावत."],
    },
  },
  {
    slug: "pm-surya-ghar",
    title: { en: "PM-Surya Ghar: Muft Bijli Yojana", mr: "पीएम-सूर्य घर मोफत वीज योजना" },
    subtitle: { en: "Rooftop solar subsidy up to ₹78,000 for residential households.", mr: "घरगुती रूफटॉप सोलरसाठी ₹७८,००० पर्यंत सबसिडी." },
    category: "energy",
    level: "Central",
    state: "All India",
    benefit: "Up to ₹78,000 subsidy",
    officialUrl: "https://pmsuryaghar.gov.in/",
    documents: [
      { id: "bill", en: "Latest Electricity Bill", mr: "नवीनतम वीज बिल" },
      { id: "aadhaar", en: "Aadhaar Card of Connection Owner", mr: "वीज कनेक्शन धारकाचे आधार कार्ड" },
      { id: "bank", en: "Cancelled Cheque / Passbook", mr: "रद्द केलेला चेक / बँक पासबुक" },
    ],
    rejectionReasons: {
      en: ["Electricity bill name does not match bank account.", "Using an unregistered solar vendor."],
      mr: ["वीज बिलावरील नाव आणि बँक खाते जुळत नसणे.", "अनधिकृत विक्रेत्याकडून काम करणे."],
    },
  },
  {
    slug: "pmay-urban-2",
    title: { en: "PM Awas Yojana – Urban 2.0", mr: "पीएम आवास योजना – शहरी २.०" },
    subtitle: { en: "Affordable housing assistance for eligible urban families.", mr: "शहरी भागातील पात्र कुटुंबांना घरकुलासाठी आर्थिक मदत." },
    category: "housing",
    level: "Central",
    state: "All India",
    benefit: "Housing Subsidy",
    officialUrl: "https://pmay-urban.gov.in/",
    documents: [
      { id: "aadhaar", en: "Aadhaar of Applicant & Family", mr: "अर्जदार व कुटुंबाचे आधार कार्ड" },
      { id: "income", en: "Income Certificate", mr: "उत्पन्नाचा दाखला" },
    ],
    rejectionReasons: {
      en: ["Family already owns a pucca house anywhere in India.", "Income exceeds limits."],
      mr: ["भारतात कुठेही आधीच पक्के घर असणे.", "उत्पन्न मर्यादेपेक्षा जास्त असणे."],
    },
  },
  {
    slug: "national-scholarship-portal",
    title: { en: "National Scholarship Portal (NSP)", mr: "राष्ट्रीय शिष्यवृत्ती पोर्टल (NSP)" },
    subtitle: { en: "Central & state scholarships for Pre-Matric, Post-Matric & Merit students.", mr: "शालेय व कॉलेज विद्यार्थ्यांसाठी केंद्र आणि राज्य शिष्यवृत्ती." },
    category: "education",
    level: "Central",
    state: "All India",
    benefit: "Tuition + Maintenance",
    officialUrl: "https://scholarships.gov.in/",
    documents: [
      { id: "aadhaar", en: "Aadhaar Card (OTR registered)", mr: "आधार कार्ड (OTR नोंदणीकृत)" },
      { id: "income", en: "Valid Income Certificate", mr: "उत्पन्नाचा दाखला" },
      { id: "marksheet", en: "Previous Year Marksheet", mr: "मागील वर्षाची गुणपत्रिका" },
    ],
    rejectionReasons: {
      en: ["Institute verification pending before deadline.", "Bank account not seeded for DBT."],
      mr: ["मुदतीपूर्वी कॉलेज पडताळणी न होणे.", "बँक खाते DBT लिंक नसणे."],
    },
  },
  {
    slug: "mahadbt-scholarships",
    title: { en: "MahaDBT Post-Matric Scholarships", mr: "महाडीबीटी (MahaDBT) शिष्यवृत्ती" },
    subtitle: { en: "Maharashtra state scholarships for EBC, OBC, SC, ST, VJNT & Minority students.", mr: "महाराष्ट्रातील विद्यार्थ्यांसाठी पोस्ट-मॅट्रिक आणि ईबीसी शिष्यवृत्ती." },
    category: "education",
    level: "State",
    state: "Maharashtra",
    benefit: "Up to 100% Tuition Fee",
    officialUrl: "https://mahadbt.maharashtra.gov.in/",
    documents: [
      { id: "aadhaar", en: "Aadhaar Card (NPCI linked)", mr: "आधार कार्ड (NPCI लिंक)" },
      { id: "domicile", en: "Maharashtra Domicile Certificate", mr: "महाराष्ट्र रहिवासी दाखला" },
      { id: "income", en: "Tahsildar Income Certificate", mr: "तहसीलदार उत्पन्नाचा दाखला" },
    ],
    rejectionReasons: {
      en: ["Bank account not NPCI seeded.", "Missing current FY Income Certificate."],
      mr: ["बँक खाते NPCI लिंक नसणे.", "चालू आर्थिक वर्षाचा उत्पन्नाचा दाखला नसणे."],
    },
  },
  {
    slug: "pm-ujjwala-yojana",
    title: { en: "PM Ujjwala Yojana (PMUY)", mr: "पीएम उज्ज्वला योजना" },
    subtitle: { en: "Free LPG gas connection support for adult women from eligible households.", mr: "पात्र कुटुंबातील महिलांसाठी मोफत एलपीजी गॅस कनेक्शन." },
    category: "women",
    level: "Central",
    state: "All India",
    benefit: "Free LPG Connection",
    officialUrl: "https://www.pmuy.gov.in/",
    documents: [
      { id: "aadhaar", en: "Aadhaar Card of Applicant", mr: "अर्जदार महिलेचे आधार कार्ड" },
      { id: "ration", en: "BPL / Ration Card", mr: "बीपीएल / रेशन कार्ड" },
    ],
    rejectionReasons: {
      en: ["Household already has an existing LPG connection.", "Applicant is under 18 years old."],
      mr: ["घरात आधीच एलपीजी कनेक्शन असणे.", "अर्जदाराचे वय १८ पेक्षा कमी असणे."],
    },
  },
  {
    slug: "atal-pension-yojana",
    title: { en: "Atal Pension Yojana (APY)", mr: "अटल पेन्शन योजना" },
    subtitle: { en: "Guaranteed monthly pension of ₹1,000–₹5,000 after age 60.", mr: "वय ६० नंतर दरमहा ₹१,००० ते ₹५,००० पेन्शन." },
    category: "banking",
    level: "Central",
    state: "All India",
    benefit: "₹1,000–₹5,000 / month",
    officialUrl: "https://www.npscra.nsdl.co.in/",
    documents: [
      { id: "aadhaar", en: "Aadhaar Card", mr: "आधार कार्ड" },
      { id: "bank", en: "Savings Bank Account", mr: "बचत बँक खाते" },
    ],
    rejectionReasons: {
      en: ["Applicant is an income tax payer.", "Age outside 18–40 years eligibility window."],
      mr: ["अर्जदार आयकरदाता असणे.", "वय १८ ते ४० वर्षांच्या बाहेर असणे."],
    },
  },
  {
    slug: "pmkvy-skills",
    title: { en: "PM Kaushal Vikas Yojana (PMKVY)", mr: "पीएम कौशल्य विकास योजना" },
    subtitle: { en: "Free industry-certified skill training for Indian youth.", mr: "तरुणांसाठी मोफत प्रमाणित कौशल्य प्रशिक्षण." },
    category: "skills",
    level: "Central",
    state: "All India",
    benefit: "Free Training + Certificate",
    officialUrl: "https://www.skillindiadigital.gov.in/",
    documents: [
      { id: "aadhaar", en: "Aadhaar Card", mr: "आधार कार्ड" },
      { id: "edu", en: "Education Certificate", mr: "शैक्षणिक प्रमाणपत्र" },
    ],
    rejectionReasons: {
      en: ["Incomplete attendance during training module.", "Mismatch in Aadhaar e-KYC details."],
      mr: ["प्रशिक्षणात अपुरी उपस्थिती.", "आधार e-KYC माहिती जुळत नसणे."],
    },
  },
  {
    slug: "nsap-social-pension",
    title: { en: "NSAP Old Age / Widow / Disability Pension", mr: "राष्ट्रीय सामाजिक सहाय्य पेन्शन योजना" },
    subtitle: { en: "Monthly financial assistance for BPL elderly, widows, and persons with disabilities.", mr: "बीपीएल ज्येष्ठ नागरिक, विधवा आणि दिव्यांगांसाठी मासिक पेन्शन." },
    category: "welfare",
    level: "Central",
    state: "All India",
    benefit: "Monthly Pension",
    officialUrl: "https://nsap.nic.in/",
    documents: [
      { id: "aadhaar", en: "Aadhaar Card", mr: "आधार कार्ड" },
      { id: "bpl", en: "BPL Card / Income Proof", mr: "बीपीएल कार्ड / उत्पन्नाचा दाखला" },
    ],
    rejectionReasons: {
      en: ["Not listed in valid BPL category.", "Life certificate (Jeevan Pramaan) not renewed."],
      mr: ["बीपीएल यादीत नाव नसणे.", "हयातीचा दाखला (जीवन प्रमाण) अद्ययावत नसणे."],
    },
  },
];
