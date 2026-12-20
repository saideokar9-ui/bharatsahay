export type Lang = "en" | "mr";

export type ChecklistItem = {
  id: string;
  en: string;
  mr: string;
};

export type ChecklistData = {
  slug: string;
  persona: "student" | "homeowner" | "farmer";
  officialUrl: string;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  documents: ChecklistItem[];
  rejectionReasons: Record<Lang, string[]>;
};

export const CHECKLISTS: ChecklistData[] = [
  {
    slug: "mahadbt-scholarship-documents",
    persona: "student",
    officialUrl: "https://mahadbt.maharashtra.gov.in/",
    title: {
      en: "MahaDBT Scholarship Document Checklist",
      mr: "महाडीबीटी (MahaDBT) शिष्यवृत्ती कागदपत्रे यादी",
    },
    subtitle: {
      en: "Complete list for Post-Matric & EBC scholarships in Maharashtra.",
      mr: "महाराष्ट्रातील पोस्ट-मॅट्रिक आणि ईबीसी शिष्यवृत्तीसाठी आवश्यक कागदपत्रे.",
    },
    documents: [
      { id: "aadhaar", en: "Aadhaar Card (linked with mobile & bank NPCI)", mr: "आधार कार्ड (मोबाईल आणि बँक NPCI लिंक असलेले)" },
      { id: "income", en: "Income Certificate (Tahsildar / valid current FY)", mr: "उत्पन्नाचा दाखला (तहसीलदार / चालू आर्थिक वर्षाचा)" },
      { id: "domicile", en: "Maharashtra Domicile Certificate", mr: "महाराष्ट्र रहिवासी दाखला (Domicile)" },
      { id: "cap", en: "CAP Allotment Letter / College Admission Receipt", mr: "कॅप अलॉटमेंट लेटर / कॉलेज प्रवेश पावती" },
      { id: "marksheet", en: "Previous Year Passing Marksheet (10th/12th/Last Sem)", mr: "मागील वर्षाची गुणपत्रिका (१०वी/१२वी/शेवटचे सेमिस्टर)" },
      { id: "caste", en: "Caste Certificate & Validity (if applicable)", mr: "जात प्रमाणपत्र आणि जात वैधता (लागू असल्यास)" },
      { id: "bank", en: "Bank Passbook (first page with IFSC & Account No.)", mr: "बँक पासबुक (पहिले पान - IFSC आणि खाते क्रमांक)" },
    ],
    rejectionReasons: {
      en: [
        "Bank account is not NPCI/Aadhaar seeded for DBT.",
        "Name spelling mismatch between Aadhaar card and marksheet.",
        "Expired or missing Tahsildar Income Certificate.",
        "Blurry PDF uploads or file size above portal limit.",
      ],
      mr: [
        "बँक खाते डीबीटीसाठी (DBT) आधार / NPCI लिंक नसणे.",
        "आधार कार्ड आणि गुणपत्रिकेवरील नावाच्या स्पेलिंगमध्ये तफावत.",
        "उत्पन्नाचा दाखला कालबाह्य असणे किंवा नसणे.",
        "कागदपत्रे अस्पष्ट असणे किंवा फाईल साईज मर्यादेपेक्षा जास्त असणे.",
      ],
    },
  },
  {
    slug: "pm-surya-ghar-documents",
    persona: "homeowner",
    officialUrl: "https://pmsuryaghar.gov.in/",
    title: {
      en: "PM-Surya Ghar Rooftop Solar Checklist",
      mr: "पीएम-सूर्य घर मोफत वीज योजना कागदपत्रे यादी",
    },
    subtitle: {
      en: "Documents needed to claim up to ₹78,000 rooftop solar subsidy.",
      mr: "₹७८,००० पर्यंत रूफटॉप सोलर सबसिडी मिळवण्यासाठी लागणारी कागदपत्रे.",
    },
    documents: [
      { id: "bill", en: "Latest Electricity Bill (with Consumer Number)", mr: "नुकतेच भरलेले वीज बिल (ग्राहक क्रमांक असलेले)" },
      { id: "aadhaar", en: "Aadhaar Card of Electricity Connection Owner", mr: "वीज कनेक्शन धारकाचे आधार कार्ड" },
      { id: "bank", en: "Cancelled Cheque / Bank Passbook for DBT subsidy", mr: "रद्द केलेला चेक / बँक पासबुक (सबसिडीसाठी)" },
      { id: "photo", en: "Passport-size Photograph", mr: "पासपोर्ट आकाराचा फोटो" },
      { id: "roof", en: "Roof Ownership Proof / Index II (or Society NOC)", mr: "घराच्या छताचा पुरावा / इंडेक्स २ (किंवा सोसायटी NOC)" },
    ],
    rejectionReasons: {
      en: [
        "Name on electricity bill does not match bank account holder.",
        "Applying through an unregistered vendor instead of portal list.",
        "Incorrect sanctioned load vs. solar plant capacity.",
      ],
      mr: [
        "वीज बिलावरील नाव आणि बँक खातेदाराचे नाव जुळत नसणे.",
        "पोर्टलवरील नोंदणीकृत विक्रेत्याशिवाय इतर ठिकाणाहून काम करणे.",
        "मंजूर वीज भार आणि सोलर क्षमतेमध्ये तफावत.",
      ],
    },
  },
  {
    slug: "solar-pump-documents",
    persona: "farmer",
    officialUrl: "https://www.mahadiscom.in/solar_MTSKPY/",
    title: {
      en: "Farmer Solar Pump (PM-KUSUM / Magel Tyala) Checklist",
      mr: "शेतकरी सौर कृषी पंप (मागेल त्याला / कुसुम) कागदपत्रे यादी",
    },
    subtitle: {
      en: "Required records for subsidized 3 HP, 5 HP, and 7.5 HP solar pumps.",
      mr: "३ HP, ५ HP आणि ७.५ HP सौर कृषी पंपासाठी लागणारी कागदपत्रे.",
    },
    documents: [
      { id: "satbara", en: "Updated 7/12 Extract (Satbara) with water source entry", mr: "अद्ययावत ७/१२ उतारा (विहीर/बोअरवेल नोंद असलेला)" },
      { id: "eight-a", en: "8A Extract (Land Holding Certificate)", mr: "८-अ उतारा" },
      { id: "aadhaar", en: "Aadhaar Card (linked to mobile number)", mr: "आधार कार्ड (मोबाईल लिंक असलेले)" },
      { id: "bank", en: "Bank Passbook Copy", mr: "बँक पासबुक झेरॉक्स" },
      { id: "caste", en: "Caste Certificate (for SC/ST extra subsidy)", mr: "जात प्रमाणपत्र (SC/ST अतिरिक्त सबसिडीसाठी)" },
      { id: "photo", en: "Passport-size Photograph", mr: "पासपोर्ट आकाराचा फोटो" },
    ],
    rejectionReasons: {
      en: [
        "Water source (well/borewell) is not recorded on the 7/12 extract.",
        "Already having an active agricultural electricity connection on the same land.",
        "Joint land ownership without co-owner NOC.",
      ],
      mr: [
        "७/१२ उताऱ्यावर विहीर किंवा बोअरवेलची नोंद नसणे.",
        "त्याच जमिनीवर आधीच कृषी वीज कनेक्शन असणे.",
        "सामायिक ७/१२ असल्यास इतर हिस्सेदारांचे संमतीपत्र (NOC) नसणे.",
      ],
    },
  },
];
