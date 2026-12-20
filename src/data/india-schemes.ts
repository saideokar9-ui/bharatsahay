export type Lang = "en" | "mr";

export type CategoryId =
  | "all"
  | "agriculture"
  | "education"
  | "health"
  | "housing"
  | "business"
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
  state: string; // "All India" or specific state/UT
  benefit: string;
  officialUrl: string;
  documents: { id: string; en: string; mr: string }[];
  rejectionReasons: Record<Lang, string[]>;
};

export const CATEGORIES: { id: CategoryId; en: string; mr: string }[] = [
  { id: "all", en: "All Categories", mr: "सर्व श्रेणी" },
  { id: "agriculture", en: "Agriculture & Rural", mr: "शेती व ग्रामीण" },
  { id: "education", en: "Education & Scholarships", mr: "शिक्षण व शिष्यवृत्ती" },
  { id: "health", en: "Health & Insurance", mr: "आरोग्य व विमा" },
  { id: "housing", en: "Housing & Shelter", mr: "घरकुल योजना" },
  { id: "business", en: "Business & MSME", mr: "व्यवसाय व कर्ज" },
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
      { id: "mobile", en: "Active Mobile Number", mr: "सक्रिय मोबाईल क्रमांक" },
    ],
    rejectionReasons: {
      en: ["Family not listed in SECC / eligible Ration Card database.", "Name mismatch between Ration Card and Aadhaar."],
      mr: ["रेशन कार्ड किंवा SECC यादीत नाव नसणे.", "नावाच्या स्पेलिंगमध्ये तफावत."],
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
    slug: "pm-vishwakarma",
    title: { en: "PM Vishwakarma Yojana", mr: "पीएम विश्वकर्मा योजना" },
    subtitle: { en: "Skill training, toolkit support & collateral-free loans for traditional artisans.", mr: "पारंपारिक कारागिरांसाठी प्रशिक्षण, टूलकिट आणि कमी व्याजात कर्ज." },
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
      { id: "land", en: "Land/Property Document (for BLC)", mr: "जागेचे कागदपत्र" },
    ],
    rejectionReasons: {
      en: ["Family already owns a pucca house anywhere in India.", "Income exceeds EWS/LIG/MIG limits."],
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
      { id: "bank", en: "Student Bank Account (DBT enabled)", mr: "विद्यार्थ्याचे बँक खाते" },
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
      { id: "cap", en: "CAP Allotment / Admission Receipt", mr: "कॅप अलॉटमेंट / प्रवेश पावती" },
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
      { id: "bank", en: "Bank Passbook", mr: "बँक पासबुक" },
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
      { id: "mobile", en: "Mobile Number", mr: "मोबाईल क्रमांक" },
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
      { id: "bank", en: "Bank Account Details", mr: "बँक खाते तपशील" },
      { id: "edu", en: "Education Certificate", mr: "शैक्षणिक प्रमाणपत्र" },
    ],
    rejectionReasons: {
      en: ["Incomplete attendance during training module.", "Mismatch in Aadhaar e-KYC details."],
      mr: ["प्रशिक्षणात अपुरी उपस्थिती.", "आधार e-KYC माहिती जुळत नसणे."],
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
      { id: "age", en: "Age / Disability / Death Certificate (as applicable)", mr: "वय / दिव्यांगत्व / मृत्यू दाखला" },
    ],
    rejectionReasons: {
      en: ["Not listed in valid BPL category.", "Life certificate (Jeevan Pramaan) not renewed."],
      mr: ["बीपीएल यादीत नाव नसणे.", "हयातीचा दाखला (जीवन प्रमाण) अद्ययावत नसणे."],
    },
  },
];
