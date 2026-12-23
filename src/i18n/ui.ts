import type { Locale } from './locale';

const en = {
  'meta.title': 'Ohad Green, senior software engineer',
  'meta.description':
    'Senior software engineer with 20 years of experience. Open to full-time roles and freelance projects: backends, AI features, browser extensions and data pipelines.',
  'nav.label': 'Main',
  'nav.projects': 'Projects',
  'nav.services': 'Services',
  'nav.experience': 'Experience',
  'nav.contact': 'Contact',
  'nav.skip': 'Skip to content',
  'lang.switch': 'עברית',
  'lang.switchLabel': 'קראו את האתר בעברית',
  'hero.photoAlt': 'Ohad Green, smiling, on a street hung with colourful balloons',
  availability: 'Open to full-time roles and freelance projects',
  'hero.cta.contact': 'Get in touch',
  'hero.cta.cv': 'Download CV (PDF)',
  'projects.title': 'Projects',
  'projects.lede': 'Example projects I built on my own time: two running in production, one on the way.',
  'project.live': 'Live site',
  'project.store': 'Chrome store',
  'project.source': 'Source code',
  'project.caseStudy': 'Case study',
  'project.statusLive': 'Live',
  'sentimentor.diagramAlt': 'Architecture: the Handler service reads comments from the YouTube API, stores data in MongoDB and sends analysis requests through the ActiveMQ message queue to the Worker service, which calls the LLM and sends the results back through the queue.',
  'xcaps.badge': 'In progress: backend complete, mobile app in design',
  'xcaps.concept': 'Design concept',
  'services.title': 'What I can build for you',
  'services.lede': 'Have a problem that software should solve? These are the kinds of projects I take on.',
  'experience.title': 'Experience',
  'experience.education': 'Education',
  'about.title': 'How I work',
  'about.body':
    'I have spent my career working hand in hand with the people who talk to customers, turning what clients ask for into technical designs, and checking that what we shipped solved the problem they actually had. I can work on my own, support a team, or take the lead, and I am as comfortable explaining a system to a CEO as to an engineer.',
  'contact.title': 'Let’s talk',
  'contact.lede': 'Hiring for a senior engineering role, or have something you need built? Write to me.',
  'contact.email': 'Email',
  'contact.linkedin': 'LinkedIn',
  'contact.github': 'GitHub',
  'case.back': 'Back to all projects',
  'case.architecture': 'Architecture',
  'case.screens': 'Screens',
  'notFound.title': 'This page doesn’t exist',
  'notFound.body': 'The link may be old or mistyped. Start from the home page:',
};

export type UiKey = keyof typeof en;

const he: Record<UiKey, string> = {
  'meta.title': 'אוהד גרין, מהנדס תוכנה בכיר',
  'meta.description':
    'מהנדס תוכנה בכיר עם 20 שנות ניסיון. פתוח למשרה מלאה ולפרויקטים כפרילנסר: מערכות backend, יכולות AI, תוספים לדפדפן וצינורות נתונים.',
  'nav.label': 'ראשי',
  'nav.projects': 'פרויקטים',
  'nav.services': 'שירותים',
  'nav.experience': 'ניסיון',
  'nav.contact': 'יצירת קשר',
  'nav.skip': 'דילוג לתוכן',
  'lang.switch': 'English',
  'lang.switchLabel': 'Read this site in English',
  'hero.photoAlt': 'אוהד גרין מחייך, ברחוב שמעליו תלויים בלונים צבעוניים',
  availability: 'פתוח למשרה מלאה ולפרויקטים כפרילנסר',
  'hero.cta.contact': 'דברו איתי',
  'hero.cta.cv': 'להורדת קורות החיים (PDF)',
  'projects.title': 'פרויקטים',
  'projects.lede': 'פרויקטים לדוגמה שבניתי לאחרונה: שניים רצים בפרודקשן, ואחד בדרך.',
  'project.live': 'האתר',
  'project.store': 'חנות Chrome',
  'project.source': 'קוד מקור',
  'project.caseStudy': 'מקרה בוחן',
  'project.statusLive': 'באוויר',
  'sentimentor.diagramAlt': 'ארכיטקטורה: שירות ה-Handler קורא תגובות מ-YouTube API, שומר נתונים ב-MongoDB ושולח בקשות ניתוח דרך תור ההודעות ActiveMQ לשירות ה-Worker, שפונה למודל השפה ומחזיר את התוצאות דרך אותו תור.',
  'xcaps.badge': 'בעבודה: ה-backend מוכן, אפליקציית המובייל בשלבי עיצוב',
  'xcaps.concept': 'קונספט עיצובי',
  'services.title': 'מה אני יכול לבנות בשבילכם',
  'services.lede': 'יש לכם אתגר שתוכנה יכולה לפתור? אלה סוגי הפרויקטים שאני לוקח.',
  'experience.title': 'ניסיון',
  'experience.education': 'השכלה',
  'about.title': 'איך אני עובד',
  'about.body':
    'לאורך כל הקריירה עבדתי יד ביד עם האנשים שמדברים עם הלקוחות: תרגמתי את מה שהלקוחות ביקשו לתכנון טכני, ווידאתי שמה שסיפקנו פתר את הבעיה שבאמת הייתה להם. אני יודע לעבוד לבד, לתמוך בצוות או להוביל אותו, ומסביר מערכת למנכ״ל באותה קלות שאני מסביר אותה למהנדס.',
  'contact.title': 'בואו נדבר',
  'contact.lede': 'מגייסים למשרת פיתוח בכירה, או צריכים שמישהו יבנה לכם משהו? כתבו לי.',
  'contact.email': 'אימייל',
  'contact.linkedin': 'LinkedIn',
  'contact.github': 'GitHub',
  'case.back': 'חזרה לכל הפרויקטים',
  'case.architecture': 'ארכיטקטורה',
  'case.screens': 'מסכים',
  'notFound.title': 'הדף הזה לא קיים',
  'notFound.body': 'ייתכן שהקישור ישן או שגוי. אפשר להתחיל מדף הבית:',
};

export const ui: Record<Locale, Record<UiKey, string>> = { en, he };

export function t(locale: Locale, key: UiKey): string {
  return ui[locale][key];
}
