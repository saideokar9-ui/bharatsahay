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
  title: string;
  subtitle: string;
  ministry: string;
  category: Exclude<CategoryId, "all">;
  level: "Central";
  state: "All India";
  benefit: string;
  officialUrl: string;
  docsCount: number;
};

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "all", label: "All Categories" },
  { id: "agriculture", label: "Agriculture & Rural" },
  { id: "education", label: "Education & Scholarships" },
  { id: "health", label: "Health & Insurance" },
  { id: "startups", label: "Startups & Innovation" },
  { id: "business", label: "Business & MSME" },
  { id: "housing", label: "Housing & Shelter" },
  { id: "banking", label: "Banking & Pension" },
  { id: "women", label: "Women & Child" },
  { id: "skills", label: "Skills & Employment" },
  { id: "energy", label: "Energy & Solar" },
  { id: "welfare", label: "Social Welfare" },
];

export const STATES = [
  "All India",
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman & Nicobar", "Chandigarh", "Dadra & Nagar Haveli and Daman & Diu",
  "Delhi", "Jammu & Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
];

export const INDIA_SCHEMES: IndiaScheme[] = [
  // Agriculture
  { slug: "pm-kisan", title: "PM-KISAN Samman Nidhi", subtitle: "₹6,000 per year direct income support for eligible landholding farmer families.", ministry: "Ministry of Agriculture", category: "agriculture", level: "Central", state: "All India", benefit: "₹6,000 / year", officialUrl: "https://pmkisan.gov.in/", docsCount: 3 },
  { slug: "pm-fasal-bima", title: "PM Fasal Bima Yojana (PMFBY)", subtitle: "Affordable crop insurance covering natural calamities, pests, and crop loss.", ministry: "Ministry of Agriculture", category: "agriculture", level: "Central", state: "All India", benefit: "Crop Insurance", officialUrl: "https://pmfby.gov.in/", docsCount: 3 },
  { slug: "kisan-credit-card", title: "Kisan Credit Card (KCC)", subtitle: "Short-term working capital credit for farmers, fisheries, and animal husbandry.", ministry: "Ministry of Agriculture", category: "agriculture", level: "Central", state: "All India", benefit: "Subsidized Farm Credit", officialUrl: "https://pmkisan.gov.in/", docsCount: 3 },
  { slug: "pmmsy-fisheries", title: "Pradhan Mantri Matsya Sampada Yojana (PMMSY)", subtitle: "Financial support for fisheries infrastructure, aquaculture, and fish farmers.", ministry: "Ministry of Fisheries", category: "agriculture", level: "Central", state: "All India", benefit: "Subsidy up to 60%", officialUrl: "https://www.dof.gov.in/offerings/schemes-and-services/details/pmmkssy-2-cTN5ETMtQWa", docsCount: 4 },
  { slug: "gobardhan-mda", title: "GOBARdhan Market Development Assistance", subtitle: "₹1,500 per Metric Tonne assistance for organic fertilizers from Bio-Gas & CBG plants.", ministry: "Ministry of Chemicals & Fertilizers", category: "agriculture", level: "Central", state: "All India", benefit: "₹1,500 / MT", officialUrl: "https://www.myscheme.gov.in/", docsCount: 3 },
  // Startups & Innovation
  { slug: "dpiit-startup-india", title: "DPIIT Startup India Recognition", subtitle: "Tax exemption (80-IAC), IPR fast-tracking, and procurement relaxation for eligible startups.", ministry: "DPIIT", category: "startups", level: "Central", state: "All India", benefit: "Tax Exemption + IPR", officialUrl: "https://www.startupindia.gov.in/", docsCount: 3 },
  { slug: "startup-seed-fund", title: "Startup India Seed Fund Scheme (SISFS)", subtitle: "Early-stage proof-of-concept, prototype development, and market-entry funding.", ministry: "DPIIT", category: "startups", level: "Central", state: "All India", benefit: "Seed Grant / Debt", officialUrl: "https://seedfund.startupindia.gov.in/", docsCount: 3 },
  { slug: "nidhi-prayas", title: "DST NIDHI PRAYAS 2.0", subtitle: "Prototype grant support for young innovators and hardware/deep-tech founders.", ministry: "Dept of Science & Tech", category: "startups", level: "Central", state: "All India", benefit: "Prototype Grant", officialUrl: "https://nidhi.dst.gov.in/", docsCount: 2 },
  { slug: "prism-dsir", title: "PRISM Innovation Grant (DSIR)", subtitle: "Financial aid up to ₹20 lakh for working models, testing, and patenting.", ministry: "DSIR", category: "startups", level: "Central", state: "All India", benefit: "Up to ₹20 Lakh", officialUrl: "https://www.myscheme.gov.in/", docsCount: 3 },
  // Business & MSME
  { slug: "pmegp", title: "PMEGP Employment Generation Programme", subtitle: "Credit-linked subsidy for first-generation entrepreneurs setting up micro-enterprises.", ministry: "Ministry of MSME", category: "business", level: "Central", state: "All India", benefit: "Loan + Subsidy", officialUrl: "https://www.kviconline.gov.in/pmegpeportal/", docsCount: 3 },
  { slug: "cgtmse", title: "CGTMSE Collateral-Free MSME Loan", subtitle: "Credit guarantee allowing Micro & Small Enterprises to borrow without collateral.", ministry: "Ministry of MSME", category: "business", level: "Central", state: "All India", benefit: "Collateral-Free Guarantee", officialUrl: "https://msme.gov.in/", docsCount: 3 },
  { slug: "pm-mudra", title: "PM Mudra Yojana (PMMY)", subtitle: "Business loans for non-corporate, non-farm small and micro enterprises.", ministry: "Ministry of Finance", category: "business", level: "Central", state: "All India", benefit: "Business Loans", officialUrl: "https://www.mudra.org.in/", docsCount: 3 },
  { slug: "stand-up-india", title: "Stand-Up India Scheme", subtitle: "Greenfield enterprise loans between ₹10 lakh and ₹1 crore for SC/ST and women entrepreneurs.", ministry: "Ministry of Finance", category: "business", level: "Central", state: "All India", benefit: "₹10L – ₹1 Cr Loan", officialUrl: "https://www.standupmitra.in/", docsCount: 3 },
  { slug: "pm-vishwakarma", title: "PM Vishwakarma Yojana", subtitle: "Training, ₹15,000 toolkit e-voucher, and collateral-free loans up to ₹3 lakh for 18 traditional trades.", ministry: "Ministry of MSME", category: "business", level: "Central", state: "All India", benefit: "Toolkit + Up to ₹3L", officialUrl: "https://pmvishwakarma.gov.in/", docsCount: 3 },
  { slug: "pm-svanidhi", title: "PM SVANidhi Street Vendor Loan", subtitle: "Collateral-free working capital micro-credit for urban street vendors.", ministry: "MoHUA", category: "business", level: "Central", state: "All India", benefit: "Working Capital Loan", officialUrl: "https://pmsvanidhi.mohua.gov.in/", docsCount: 2 },
  // Education & Scholarships
  { slug: "nsp-portal", title: "National Scholarship Portal (NSP)", subtitle: "Unified portal for Central & State Pre-Matric, Post-Matric, and Merit scholarships.", ministry: "Ministry of Education", category: "education", level: "Central", state: "All India", benefit: "Tuition + Maintenance", officialUrl: "https://scholarships.gov.in/", docsCount: 4 },
  { slug: "ig-single-girl-child", title: "UGC Indira Gandhi Scholarship for Single Girl Child", subtitle: "₹36,200 per annum fellowship for single girl children enrolled in first-year PG courses.", ministry: "Ministry of Education", category: "education", level: "Central", state: "All India", benefit: "₹36,200 / year", officialUrl: "https://scholarships.gov.in/", docsCount: 3 },
  { slug: "pm-vidyalaxmi", title: "PM Vidyalaxmi Education Loan Portal", subtitle: "Simplified education loans and interest subsidies for higher studies.", ministry: "Ministry of Education", category: "education", level: "Central", state: "All India", benefit: "Education Loan + Subsidy", officialUrl: "https://www.myscheme.gov.in/", docsCount: 3 },
  // Health & Insurance
  { slug: "ayushman-bharat", title: "Ayushman Bharat (AB PM-JAY)", subtitle: "Cashless health coverage up to ₹5 lakh per eligible family per year across empaneled hospitals.", ministry: "Ministry of Health", category: "health", level: "Central", state: "All India", benefit: "Up to ₹5 Lakh / year", officialUrl: "https://pmjay.gov.in/", docsCount: 2 },
  { slug: "pm-rahat", title: "PM-RAHAT Road Accident Cashless Treatment", subtitle: "Cashless treatment up to ₹1.5 lakh per road accident victim for 7 days.", ministry: "MoRTH", category: "health", level: "Central", state: "All India", benefit: "Up to ₹1.5 Lakh", officialUrl: "https://www.myscheme.gov.in/", docsCount: 1 },
  { slug: "jan-aushadhi", title: "PM Bhartiya Janaushadhi Pariyojana", subtitle: "Quality generic medicines at affordable prices through nationwide Jan Aushadhi Kendras.", ministry: "Dept of Pharmaceuticals", category: "health", level: "Central", state: "All India", benefit: "Affordable Medicines", officialUrl: "https://janaushadhi.gov.in/", docsCount: 1 },
  // Housing & Energy
  { slug: "pmay-urban-2", title: "PM Awas Yojana – Urban 2.0", subtitle: "Affordable housing assistance for eligible urban EWS, LIG, and MIG families.", ministry: "MoHUA", category: "housing", level: "Central", state: "All India", benefit: "Housing Subsidy", officialUrl: "https://pmay-urban.gov.in/", docsCount: 3 },
  { slug: "pmay-gramin", title: "PM Awas Yojana – Gramin", subtitle: "Financial assistance for rural households to construct a pucca house with basic amenities.", ministry: "Ministry of Rural Dev", category: "housing", level: "Central", state: "All India", benefit: "Housing Grant", officialUrl: "https://pmayg.nic.in/", docsCount: 3 },
  { slug: "pm-surya-ghar", title: "PM-Surya Ghar: Muft Bijli Yojana", subtitle: "Rooftop solar installation subsidy up to ₹78,000 for residential households.", ministry: "MNRE", category: "energy", level: "Central", state: "All India", benefit: "Up to ₹78,000 Subsidy", officialUrl: "https://pmsuryaghar.gov.in/", docsCount: 3 },
  // Banking & Pension
  { slug: "pmjdy", title: "PM Jan Dhan Yojana (PMJDY)", subtitle: "Zero-balance savings bank account with RuPay debit card and insurance benefits.", ministry: "Ministry of Finance", category: "banking", level: "Central", state: "All India", benefit: "Zero-Balance Account", officialUrl: "https://pmjdy.gov.in/", docsCount: 2 },
  { slug: "atal-pension", title: "Atal Pension Yojana (APY)", subtitle: "Guaranteed monthly pension of ₹1,000 to ₹5,000 after age 60.", ministry: "Ministry of Finance", category: "banking", level: "Central", state: "All India", benefit: "₹1,000–₹5,000 / mo", officialUrl: "https://www.npscra.nsdl.co.in/", docsCount: 2 },
  { slug: "pmjjby-pmsby", title: "PM Jeevan Jyoti & Suraksha Bima Yojana", subtitle: "Low-cost annual life and accidental death/disability insurance cover.", ministry: "Ministry of Finance", category: "banking", level: "Central", state: "All India", benefit: "Life & Accident Cover", officialUrl: "https://jansuraksha.gov.in/", docsCount: 2 },
  // Women, Skills & Welfare
  { slug: "pm-ujjwala", title: "PM Ujjwala Yojana (PMUY)", subtitle: "Free LPG gas connection support for adult women from eligible households.", ministry: "MoPNG", category: "women", level: "Central", state: "All India", benefit: "Free LPG Connection", officialUrl: "https://www.pmuy.gov.in/", docsCount: 2 },
  { slug: "pmmvy-maternity", title: "PM Matru Vandana Yojana (PMMVY)", subtitle: "Direct maternity cash benefit for pregnant women and lactating mothers.", ministry: "MoWCD", category: "women", level: "Central", state: "All India", benefit: "Maternity Benefit", officialUrl: "https://pmmvy.wcd.gov.in/", docsCount: 3 },
  { slug: "pmkvy", title: "PM Kaushal Vikas Yojana (PMKVY)", subtitle: "Free industry-certified skill development training for Indian youth.", ministry: "MSDE", category: "skills", level: "Central", state: "All India", benefit: "Free Skill Training", officialUrl: "https://www.skillindiadigital.gov.in/", docsCount: 2 },
  { slug: "pm-vikas", title: "PM VIKAS (Virasat Ka Samvardhan)", subtitle: "Skilling, women leadership, and entrepreneurship support for six notified minority communities.", ministry: "Ministry of Minority Affairs", category: "skills", level: "Central", state: "All India", benefit: "Skilling + Support", officialUrl: "https://www.myscheme.gov.in/", docsCount: 2 },
  { slug: "nsap-pension", title: "NSAP Old Age / Widow / Disability Pension", subtitle: "Monthly social security pension for BPL senior citizens, widows, and divyangjans.", ministry: "Ministry of Rural Dev", category: "welfare", level: "Central", state: "All India", benefit: "Monthly Pension", officialUrl: "https://nsap.nic.in/", docsCount: 3 },
];
