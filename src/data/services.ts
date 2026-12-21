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
      en: 'Twenty years of Java/Spring and Node backends, including SaaS platforms that had to keep up with growing production load.',
      he: 'עשרים שנה של backend ב-Java/Spring וב-Node, כולל פלטפורמות SaaS שהיו צריכות לעמוד בעומס פרודקשן הולך וגדל.',
    },
  },
  {
    id: 'ai',
    title: { en: 'AI features in your product', he: 'יכולות AI בתוך המוצר שלכם' },
    evidence: {
      en: 'LLM analysis (Sentimentor), RAG-generated content (Enabley) and on-device face recognition (Spot My Kid).',
      he: 'ניתוח עם מודלי שפה (Sentimentor), תוכן שנוצר עם RAG (Enabley) וזיהוי פנים שרץ על המכשיר (Spot My Kid).',
    },
  },
  {
    id: 'extensions',
    title: { en: 'Browser extensions and automations', he: 'תוספים לדפדפן ואוטומציות' },
    evidence: {
      en: 'Spot My Kid is a published Chrome extension that takes a tedious daily chore off parents’ hands.',
      he: 'Spot My Kid הוא תוסף Chrome שמפורסם בחנות ומוריד מההורים מטלה יומית מתישה.',
    },
  },
  {
    id: 'data',
    title: { en: 'Data pipelines and integrations', he: 'צינורות נתונים ואינטגרציות' },
    evidence: {
      en: 'Large-scale ETL into eBay’s product database, and BI for Intel’s chip manufacturing.',
      he: 'ETL בהיקף גדול לבסיס נתוני המוצרים של eBay, ו-BI לייצור השבבים של Intel.',
    },
  },
];
