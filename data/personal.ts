export const SITE_URL = "https://rohin-portfolio-tau.vercel.app";

export const personal = {
  name: "Rohin Dillibabu",
  nameFormal: "Rohin DILLIBABU",
  roleLine: "Corporate Finance · FP&A · Financial Analyst — internship candidate",
  location: "Paris, France",
  email: "drohin910@gmail.com",
  phoneDisplay: "+33 7 80 87 68 41",
  phoneHref: "tel:+33780876841",
  linkedinDisplay: "linkedin.com/in/rohin-dillibabu",
  linkedinHref: "https://www.linkedin.com/in/rohin-dillibabu",
  cvHref: "/resume/Rohin-Dillibabu-CV.pdf",
  intro: [
    "Final-year Master in Management (MIM) student in Finance, Accounting and Management Control at ESSCA, Paris.",
    "As a Financial Analyst Intern, I prepared monthly reports, budget vs actual analysis and a Power BI KPI dashboard.",
    "I build Excel financial models using public filings, including a driver-based three-statement forecast for Starbucks and a DCF valuation with comparable company analysis for Airbus.",
  ],
  availability: {
    internship: "6-month end-of-studies internship",
    locations: "France",
    agreement: "Convention de stage from ESSCA",
  },
  targetRoles: ["FP&A Intern", "Corporate Finance Intern", "Financial Analyst Intern"],
} as const;

export const education = [
  {
    school: "ESSCA School of Management",
    place: "Paris",
    degree: "Master in Management (MIM), Finance, Accounting and Management Control",
    period: "2025 – 2027",
    detail:
      "Key courses: Advanced Corporate Finance (Financial Modelling) · Advanced Management Control · Consolidated Accounts & IFRS · Quantitative Methods for Finance",
  },
  {
    school: "Madras Christian College",
    place: "Chennai, India",
    degree: "Bachelor of Business Administration (BBA)",
    period: "2022 – 2025",
    detail: null,
  },
] as const;

export const experience = [
  {
    role: "Financial Analyst Intern",
    company: "Hocus Pocus VFX",
    place: "Chennai, India (Remote)",
    period: "Jun – Dec 2026",
    bullets: [
      "Compared monthly results with the budget and highlighted the main differences (budget vs actual).",
      "Built a Power BI dashboard with 6 KPIs on forecast and budget, shared with management.",
      "Prepared 6 monthly reports on revenue, costs and cash to track company performance.",
      "Independently compared the company's profitability, liquidity and solvency ratios with 3 competitors.",
    ],
  },
  {
    role: "HR Intern",
    company: "KUN Capital (Ashok Leyland)",
    place: "Chennai, India",
    period: "Feb – Mar 2025",
    bullets: [
      "Maintained accurate Excel records for 100+ employees, used by HR for payroll and reporting.",
      "Helped the HR team prepare salary data for 100+ employees before payroll.",
    ],
  },
] as const;

export const skills = [
  {
    group: "Core",
    items: ["FP&A", "Financial Analysis", "Forecasting & Scenarios", "Valuation (DCF, Comparables)", "KPI Reporting"],
  },
  {
    group: "Finance & Modelling",
    items: ["Three-Statement Modelling", "DCF (WACC, CAPM)", "Comparables", "Scenario Analysis", "NPV & IRR"],
  },
  {
    group: "Tools",
    items: ["Advanced Excel (XLOOKUP, INDEX-MATCH, CHOOSE/MATCH, PivotTables)", "Power BI", "Power Query", "DAX", "PowerPoint"],
  },
] as const;

export const languages = ["English C1 (IELTS 7.0)", "French A2 (progressing to B1)", "Tamil (native)"] as const;

export const interests = [
  "Personal Investing & Market Analysis",
  "Learning French daily",
  "Documentary video-making",
  "Chess",
  "Football",
] as const;
