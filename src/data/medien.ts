import { type CollectionEntry, getCollection } from 'astro:content';
// Not imported from utils/site-content: that module imports this one (no cycle).
const SITE_URL = 'https://bern-hypnose.ch';

export const MEDIEN_URL = `${SITE_URL}/medien/`;

export const medienPage = {
    title: 'Medien & Videos',
    seoTitle: 'Medienberichte & Videos über Hypnosetherapie in Bern – Janine Aerni',
    description:
        'Interviews, Presseberichte und kurze Videos von Janine Aerni rund um Hypnosetherapie in Bern: Ängste, Selbstwert, Sporthypnose, Ablauf einer Sitzung und mehr.'
};

/**
 * Third-party coverage. Kept as data (not a collection): rarely changes, and the
 * interview is someone else's video: it gets its own page (player, summary, chapters)
 * but no transcript – we have no rights to reproduce it.
 */
export const interview = {
    slug: 'interview-gabriel-palacios',
    pageTitle: 'Interview mit Gabriel Palacios: Von der Lehrerin zur Hypnosetherapeutin',
    youtubeId: 'Xvo0dXXAHJs',
    title: 'Neuanfang trotz Zweifeln: Von der Lehrerin zur Hypnosetherapeutin',
    channel: 'Gabriel Palacios',
    channelUrl: 'https://www.youtube.com/@GabrielPalacios',
    publishDate: new Date('2026-12-06'),
    duration: 2243, // seconds
    summary:
        'Im Gespräch mit Gabriel Palacios erzählt Janine, wie sie nach 20 Jahren als Primarlehrerin den Mut fand, neu anzufangen – über Zweifel, das Gefühl, nicht zu genügen, kleine Schritte aus der Komfortzone und die Begegnungen mit Klient:innen, die sie bis heute berühren.',
    // Chapters as published in the video description (titles are facts, not the work itself).
    chapters: [
        { t: 0, label: 'Wie ein Buch alles ins Rollen brachte' },
        { t: 129, label: 'Der Kopf war nicht bereit: Abschied nach 20 Jahren Schule' },
        { t: 319, label: 'Das Gefühl, nicht zu genügen – und wo es entstehen kann' },
        { t: 563, label: 'Die Zeit des Suchens & «Jage den Gelegenheiten nach»' },
        { t: 783, label: 'Zweifel, Rückhalt & raus aus der Komfortzone' },
        { t: 922, label: 'Die Ausbildung & erste Erfahrungen mit Hypnose' },
        { t: 1263, label: 'Kündigen vor Ausbildungsbeginn' },
        { t: 1467, label: 'Eine Janine vor und nach der Ausbildung' },
        { t: 1671, label: 'Berührende Klient:innengeschichten & die eigene Praxis' },
        { t: 1921, label: 'Wer nicht aufgibt, kann nicht scheitern' }
    ]
};

export const pressArticles = [
    {
        title: 'Hypnosetherapie in Bern',
        publication: 'Bärner Meitschi',
        url: 'https://www.baerner-meitschi.ch/hypnose-bern/',
        // Article's own og:image (Janine in the practice), cropped 16:9, credited on the card.
        image: '/posters/presse/baerner-meitschi-640.webp',
        publishDate: new Date('2026-01-03'),
        summary:
            'Die Bloggerinnen Simona und Jeanine waren selbst bei Janine in der Sitzung. Sie erklären, was Hypnose ist (und was nicht), beschreiben den Ablauf vom Vorgespräch bis zum Nachgespräch und empfehlen die Praxis von Herzen weiter.'
    }
];

export async function getPublishedVideos(): Promise<CollectionEntry<'videos'>[]> {
    const videos = await getCollection('videos', ({ data }) => !data.draft);
    return videos.sort((a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime());
}

export const videoUrl = (id: string) => `${MEDIEN_URL}${id}/`;
export const interviewPath = `/medien/${interview.slug}/`;
export const posterPath = (youtubeId: string, small = false) =>
    `/posters/videos/${youtubeId}${small ? '-640' : ''}.webp`;

/** 88 → "PT1M28S" (schema.org duration) */
export function isoDuration(seconds: number): string {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `PT${h ? `${h}H` : ''}${m ? `${m}M` : ''}${s || (!h && !m) ? `${s}S` : ''}`;
}

/** 88 → "1:28", 2243 → "37:23" */
export function formatDuration(seconds: number): string {
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}
