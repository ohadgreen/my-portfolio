import type { Localized } from '../i18n/locale';

export interface Service {
  id: string;
  title: Localized;
  evidence: Localized;
}

export const services: Service[] = [
  {
    id: 'backend',
    title: { en: 'Backend systems and APIs', he: 'מערכות backend ו-API' },
    evidence: {
      en: 'Ten years of Java/Spring backends, plus Node, including SaaS platforms built to scale with growing demand. Cloud experience with AWS (ECS, Kubernetes, SQS) and Hetzner.',
      he: 'עשר שנים של backend ב-Java/Spring, וגם Node, כולל פלטפורמות SaaS שהיו צריכות לעמוד בעומס פרודקשן הולך וגדל. ניסיון בענן: AWS, כולל ECS, Kubernetes ו-SQS, וגם Hetzner.',
    },
  },
  {
    id: 'ai',
    title: { en: 'AI features in your product', he: 'יכולות AI בתוך המוצר שלכם' },
    evidence: {
      en: 'LLM analysis, RAG-generated content and face recognition.',
      he: 'ניתוח עם מודלי שפה, תוכן שנוצר עם RAG ופתרונות זיהוי פנים.',
    },
  },
  {
    id: 'extensions',
    title: { en: 'Browser extensions and automations', he: 'תוספים לדפדפן ואוטומציות' },
    evidence: {
      en: 'Spot My Kid is a published Chrome extension that takes a tedious daily chore off parents’ hands.',
      he: 'Spot My Kid הוא תוסף Chrome שמפורסם בחנות ומזהה תמונות של בני משפחה.',
    },
  },
  {
    id: 'data',
    title: { en: 'Data pipelines, reports, dashboards and integrations', he: 'עיבוד נתונים, דוחות, דשבורדים ואינטגרציות' },
    evidence: {
      en: 'Large-scale ETL into eBay’s product database, and reports, dashboards and analytics for Intel’s chip manufacturing.',
      he: 'ETL בהיקף גדול לבסיס נתוני המוצרים של eBay, יצירת דוחות ודשבורדים לטובת מערך ייצור השבבים של Intel.',
    },
  },
];
