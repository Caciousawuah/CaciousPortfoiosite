// TypeScript source reference mirrored by static/js/main.js
// Keeps mobile menu, contact form, GitHub projects filter/sync, and IndexedDB multimedia gallery typed.

interface CuratedProject {
    id: string;
    name: string;
    title: string;
    category: string;
    categories: string[];
    badge: string;
    description: string;
    image: string;
    tags: string[];
    repoUrl: string;
    liveUrl: string;
    updated: string;
    isSoon?: boolean;
}

interface MediaItem {
    id: string;
    title: string;
    type: 'image' | 'video' | 'audio';
    src?: string;
    blob?: Blob;
    objectPosition?: string;
    description: string;
    sourceLabel?: string;
    storage?: 'indexeddb' | 'server';
    createdAt?: string;
}

declare global {
    interface Window {
        PORTFOLIO_PHP_MODE?: boolean;
        SERVER_MEDIA_ITEMS?: MediaItem[];
        __toastTimer?: ReturnType<typeof setTimeout>;
    }
}

export {};
