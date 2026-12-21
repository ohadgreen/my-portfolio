import type { ImageMetadata } from 'astro';
import type { Localized } from '../i18n/locale';
import sentimentorDiagram from '../assets/diagrams/sentimentor.svg';
import xcapsDiagram from '../assets/diagrams/x-caps.svg';
import sentimentorDashboard from '../assets/sentimentor/dashboard.png';
import smkAlbum from '../assets/spot-my-kid/whatsapp-album-label.png';
import smkReview from '../assets/spot-my-kid/panel-review-matches.png';
import smkGrid from '../assets/spot-my-kid/panel-match-grid.webp';
import smkAdd from '../assets/spot-my-kid/panel-add-watch.png';

export interface Shot {
  src: ImageMetadata;
  alt: Localized;
}

/** Architecture diagram per project (labels stay in English in both languages). */
export const diagrams: Record<string, Shot> = {
  sentimentor: {
    src: sentimentorDiagram,
    alt: {
      en: 'Architecture: the React app calls a Spring Boot orchestrator, which reads YouTube, stores data in MongoDB and sends analysis requests through ActiveMQ to an AI worker that calls OpenAI and replies through the queue.',
      he: 'ארכיטקטורה: אפליקציית React פונה לשירות תזמור ב-Spring Boot, שקורא מ-YouTube, שומר ב-MongoDB ושולח בקשות ניתוח דרך ActiveMQ ל-AI worker שפונה ל-OpenAI ומחזיר תשובות דרך התור.',
    },
  },
  'x-caps': {
    src: xcapsDiagram,
    alt: {
      en: 'Architecture: mobile apps call a NestJS API process; a separate worker process consumes Redis/BullMQ jobs, runs ffmpeg and sends push notifications; both use Postgres with PostGIS; media moves directly between the apps and S3-compatible storage through presigned URLs.',
      he: 'ארכיטקטורה: אפליקציות המובייל פונות לתהליך API ב-NestJS; תהליך worker נפרד צורך משימות מ-Redis/BullMQ, מריץ ffmpeg ושולח התראות push; שניהם עובדים מול Postgres עם PostGIS; המדיה עוברת ישירות בין האפליקציות לאחסון תואם S3 דרך כתובות חתומות.',
    },
  },
};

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
};
