import type { Localized } from '../i18n/locale';

export const profile = {
  name: { en: 'Ohad Green', he: 'אוהד גרין' } satisfies Localized,
  headline: {
    en: 'Senior software engineer with 20 years of experience, building AI-powered products.',
    he: 'מהנדס תוכנה בכיר עם 20 שנות ניסיון, בונה מוצרים מבוססי AI.',
  } satisfies Localized,
  intro: {
    en: 'I turn real business needs into working software, from scalable backends to AI features, automations and browser tools. I explain complex systems in plain language and learn new technology by building with it.',
    he: 'אני הופך צרכים עסקיים אמיתיים לתוכנה שעובדת, ממערכות backend שגדלות עם העסק ועד פיצ׳רים מבוססי AI, אוטומציות וכלים לדפדפן. אני מסביר מערכות מורכבות בשפה פשוטה, ולומד טכנולוגיות חדשות דרך בנייה בפועל.',
  } satisfies Localized,
  email: 'ohad.green@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ohad-green-4893a91/',
  github: 'https://github.com/ohadgreen',
  /** Switch to 'now' on 1 Jan 2027, then run `npm run capture`. */
  availability: 'from-jan-2027' as 'from-jan-2027' | 'now',
};
