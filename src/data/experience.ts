import type { Localized } from '../i18n/locale';

export interface Role {
  company: string;
  companyNote?: Localized;
  role: Localized;
  /** 'YYYY-MM' */
  start: string;
  /** 'YYYY-MM', or null for current */
  end: string | null;
  summary: Localized;
  tech: string[];
}

/** Newest first. CV-level descriptions only. */
export const experience: Role[] = [
  {
    company: 'Novidea',
    companyNote: { en: 'Insurance tech', he: 'אינשורטק' },
    role: { en: 'Software Engineer', he: 'מהנדס תוכנה' },
    start: '2024-09',
    end: '2026-12',
    summary: {
      en: 'Feature owner across the full lifecycle: architecture, design, development and support. Introduced AI-assisted development to the team (GitHub Copilot, Cursor, Claude Code) and built AI automations with Skills and MCPs that cut time and errors in routine work.',
      he: 'אחריות על פיצ׳רים לאורך כל מחזור החיים: ארכיטקטורה, תכנון, פיתוח ותמיכה. הטמעתי בצוות פיתוח בעזרת AI (GitHub Copilot, Cursor, Claude Code) ובניתי אוטומציות AI עם Skills ו-MCP שחוסכות זמן וטעויות בעבודה השוטפת.',
    },
    tech: ['Salesforce', 'Claude Code', 'Cursor', 'GitHub Copilot', 'MCP'],
  },
  {
    company: 'Enabley.io',
    companyNote: { en: 'Learning management SaaS', he: 'SaaS לניהול למידה' },
    role: { en: 'Software Engineer', he: 'מהנדס תוכנה' },
    start: '2022-06',
    end: '2024-07',
    summary: {
      en: 'End-to-end ownership of key features in a global SaaS product. Kept the system scaling with growing production usage through continuous architecture improvements, and built AI-generated tailored content with RAG.',
      he: 'אחריות מקצה לקצה על פיצ׳רים מרכזיים במוצר SaaS גלובלי. שיפורי ארכיטקטורה מתמשכים כדי שהמערכת תעמוד בשימוש הגדל בפרודקשן, ובניית יכולת ליצירת תוכן מותאם אישית עם AI ו-RAG.',
    },
    tech: ['Java', 'Spring Boot', 'Spring Cloud', 'MongoDB', 'MySQL', 'SQS', 'Redis', 'AWS', 'React'],
  },
  {
    company: 'Alcide.io',
    companyNote: { en: 'Cybersecurity, acquired by Rapid7', he: 'סייבר, נרכשה על ידי Rapid7' },
    role: { en: 'Backend Developer', he: 'מפתח Backend' },
    start: '2021-01',
    end: '2022-06',
    summary: {
      en: 'SaaS Platforms team, building cloud-based cybersecurity products.',
      he: 'צוות פלטפורמות ה-SaaS, פיתוח מוצרי סייבר מבוססי ענן.',
    },
    tech: ['Java', 'Spring Boot', 'Go', 'Python', 'MongoDB', 'MySQL', 'Kafka', 'AWS', 'Kubernetes', 'ECS'],
  },
  {
    company: 'Odysii',
    companyNote: { en: 'eCommerce', he: 'מסחר אלקטרוני' },
    role: { en: 'Full-Stack Developer', he: 'מפתח Full-Stack' },
    start: '2019-07',
    end: '2020-06',
    summary: {
      en: 'Web applications for point-of-purchase management systems used in gas stations.',
      he: 'אפליקציות web למערכות ניהול נקודות מכירה בתחנות דלק.',
    },
    tech: ['Java', 'Spring', 'MySQL', 'Angular'],
  },
  {
    company: 'eBay',
    companyNote: { en: 'eCommerce', he: 'מסחר אלקטרוני' },
    role: { en: 'Backend Java Developer', he: 'מפתח Java Backend' },
    start: '2012-10',
    end: '2018-12',
    summary: {
      en: 'ETL processes integrating large data sets into eBay’s product database. Led a team of three developers: task planning, prioritization, design and code reviews.',
      he: 'תהליכי ETL לשילוב מאגרי נתונים גדולים בבסיס נתוני המוצרים של eBay. הובלת צוות של שלושה מפתחים: חלוקת משימות, תעדוף, תכנון וקוד-ריוויו.',
    },
    tech: ['Java', 'Spring', 'PL/SQL', 'Oracle', 'Talend'],
  },
  {
    company: 'Intel Fab 28',
    companyNote: { en: 'Semiconductor manufacturing', he: 'ייצור שבבים' },
    role: { en: 'BI Engineer', he: 'מהנדס BI' },
    start: '2006-04',
    end: '2012-09',
    summary: {
      en: 'Data analysis and BI solutions for stakeholders across the fab, to optimize the microchip manufacturing process.',
      he: 'ניתוח נתונים ופתרונות BI לגורמים שונים במפעל, לשיפור תהליך ייצור השבבים.',
    },
    tech: ['PL/SQL', 'Oracle', 'BusinessObjects', 'SSRS'],
  },
];

export const education: Localized = {
  en: 'B.Sc. Industrial Engineering and Management, Ben-Gurion University',
  he: 'B.Sc. בהנדסת תעשייה וניהול, אוניברסיטת בן-גוריון',
};
