import type { ImageMetadata } from 'astro';
import type { Locale, Localized } from '../i18n/locale';
import sentimentorDiagram from '../assets/diagrams/sentimentor.svg';
import sentimentorDiagramPhone from '../assets/diagrams/sentimentor.phone.svg';
import xcapsDiagram from '../assets/diagrams/x-caps.svg';
import xcapsDiagramPhone from '../assets/diagrams/x-caps.phone.svg';
import sentimentorDashboard from '../assets/sentimentor/dashboard.png';
import smkAlbum from '../assets/spot-my-kid/whatsapp-album-label.png';
import smkReview from '../assets/spot-my-kid/panel-review-matches.png';
import smkGrid from '../assets/spot-my-kid/panel-match-grid.webp';
import smkAdd from '../assets/spot-my-kid/panel-add-watch.png';
import xcen1 from '../assets/x-caps/en/01-nearby.png';
import xcen2 from '../assets/x-caps/en/02-book.png';
import xcen3 from '../assets/x-caps/en/03-ready.png';
import xcen4 from '../assets/x-caps/en/04-preview.png';
import xcen5 from '../assets/x-caps/en/05-unlocked.png';
import xche1 from '../assets/x-caps/he/01-nearby.png';
import xche2 from '../assets/x-caps/he/02-book.png';
import xche3 from '../assets/x-caps/he/03-ready.png';
import xche4 from '../assets/x-caps/he/04-preview.png';
import xche5 from '../assets/x-caps/he/05-unlocked.png';

export interface Shot {
  /** One image, or one per language (screens with translated text). */
  src: ImageMetadata | Localized<ImageMetadata>;
  alt: Localized;
}

/** Architecture diagram per project (labels stay in English in both languages). */
export const diagrams: Record<string, { src: ImageMetadata; phone: ImageMetadata; alt: Localized }> = {
  sentimentor: {
    src: sentimentorDiagram,
    phone: sentimentorDiagramPhone,
    alt: {
      en: 'Architecture: the React app calls a Spring Boot orchestrator, which reads YouTube, stores data in MongoDB and sends analysis requests through ActiveMQ to an AI worker that calls OpenAI and replies through the queue.',
      he: 'ארכיטקטורה: אפליקציית React פונה לשירות תזמור ב-Spring Boot, שקורא מ-YouTube, שומר ב-MongoDB ושולח בקשות ניתוח דרך ActiveMQ ל-AI worker שפונה ל-OpenAI ומחזיר תשובות דרך התור.',
    },
  },
  'x-caps': {
    src: xcapsDiagram,
    phone: xcapsDiagramPhone,
    alt: {
      en: 'Architecture: mobile apps call a NestJS API process; a separate worker process consumes Redis/BullMQ jobs, runs ffmpeg and sends push notifications; both use Postgres with PostGIS; media moves directly between the apps and S3-compatible storage through presigned URLs.',
      he: 'ארכיטקטורה: אפליקציות המובייל פונות לתהליך API ב-NestJS; תהליך worker נפרד צורך משימות מ-Redis/BullMQ, מריץ ffmpeg ושולח התראות push; שניהם עובדים מול Postgres עם PostGIS; המדיה עוברת ישירות בין האפליקציות לאחסון תואם S3 דרך כתובות חתומות.',
    },
  },
};

export const shotSrc = (shot: Shot, locale: Locale): ImageMetadata =>
  'src' in shot.src ? (shot.src as ImageMetadata) : (shot.src as Localized<ImageMetadata>)[locale];

/** Extra screenshots shown in a case study, in order. */
export const galleries: Record<string, Shot[]> = {
  sentimentor: [
    {
      src: sentimentorDashboard,
      alt: {
        en: 'The dashboard: recent videos with their top words and sentiment toward a subject, and trend analyses with daily sentiment charts',
        he: 'לוח הבקרה: סרטונים אחרונים עם המילים הבולטות והסנטימנט כלפי נושא, וניתוחי מגמה עם גרפים יומיים',
      },
    },
  ],
  'spot-my-kid': [
    {
      src: smkAlbum,
      alt: {
        en: 'In WhatsApp, a class album labelled “Geva 6”: six of its photos show the watched child',
        he: 'בוואטסאפ, אלבום כיתתי שמסומן „Geva 6”: הילד מופיע בשש מהתמונות שבו',
      },
    },
    {
      src: smkReview,
      alt: {
        en: 'The side panel offers to review 8 new photos of the child and shows five matches with their scores',
        he: 'חלונית הצד מציעה לעבור על 8 תמונות חדשות של הילד ומציגה חמש התאמות עם הציונים שלהן',
      },
    },
    {
      src: smkGrid,
      alt: {
        en: 'A grid of 19 matched photos, each with its similarity score and face size, ready to untick or send',
        he: 'רשת של 19 תמונות שזוהו, לכל אחת ציון דמיון וגודל הפנים, מוכנות לסינון או לשליחה',
      },
    },
    {
      src: smkAdd,
      alt: {
        en: 'Setting up a watch: which group to watch, where to send matches, the child’s name, reference photos and a match threshold',
        he: 'הגדרת מעקב: איזו קבוצה לעקוב, לאן לשלוח התאמות, שם הילד, תמונות ייחוס וסף התאמה',
      },
    },
  ],
  'x-caps': [
    {
      src: { en: xcen1, he: xche1 },
      alt: {
        en: 'Design concept: a map of the Tel Aviv coast with photographers available at Gordon and Hilton beaches',
        he: 'קונספט עיצובי: מפה של חוף תל אביב עם צלמים זמינים בחופי גורדון והילטון',
      },
    },
    {
      src: { en: xcen2, he: xche2 },
      alt: {
        en: 'Design concept: booking Noa, a surf photographer, for a 15-minute session at 10:30 for ₪120',
        he: 'קונספט עיצובי: הזמנת נועה, צלמת גלישה, לסשן של 15 דקות ב-10:30 במחיר ₪120',
      },
    },
    {
      src: { en: xcen3, he: xche3 },
      alt: {
        en: 'Design concept: the session starts in 5 minutes, Noa is on the beach, with an “I’m ready” button',
        he: 'קונספט עיצובי: הסשן מתחיל בעוד 5 דקות, נועה כבר בחוף, עם כפתור „אני מוכן/ה”',
      },
    },
    {
      src: { en: xcen4, he: xche4 },
      alt: {
        en: 'Design concept: a watermarked preview clip and photos, with a button to unlock the full set for ₪89',
        he: 'קונספט עיצובי: קליפ ותמונות תצוגה מקדימה עם סימן מים, וכפתור לפתיחת כל הצילומים ב-₪89',
      },
    },
    {
      src: { en: xcen5, he: xche5 },
      alt: {
        en: 'Design concept: the unlocked session video and 24 photos, ready to download or share',
        he: 'קונספט עיצובי: סרטון הסשן ו-24 תמונות פתוחים, מוכנים להורדה או לשיתוף',
      },
    },
  ],
};
