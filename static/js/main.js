'use strict';

// ==========================================
// 1. MOBILE NAVIGATION TOGGLE
// ==========================================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Shared Toast Notification Helper
function showToast(message) {
    const toast = document.getElementById('toastBanner');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 3200);
}

// ==========================================
// 2. CONTACT FORM SUBMISSION (PHP + STATIC FALLBACK)
// ==========================================
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');

if (contactForm) {
    contactForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const nameInput = document.getElementById('nameInput');
        const emailInput = document.getElementById('emailInput');
        const messageInput = document.getElementById('messageInput');

        const payload = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            message: messageInput.value.trim()
        };

        if (!payload.name || !payload.email || !payload.message) {
            if (errorMessage) {
                errorMessage.textContent = 'Please fill in all fields.';
                errorMessage.classList.add('show');
                setTimeout(() => errorMessage.classList.remove('show'), 3500);
            }
            return;
        }

        const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';

        if (isHttp) {
            try {
                const response = await fetch('contact.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                const contentType = response.headers.get('content-type') || '';
                if (contentType.includes('application/json')) {
                    const result = await response.json();
                    if (response.ok) {
                        if (successMessage) {
                            successMessage.textContent = result.success || 'Thank you! Your message has been sent.';
                            successMessage.classList.add('show');
                            setTimeout(() => successMessage.classList.remove('show'), 4000);
                        }
                        contactForm.reset();
                        return;
                    }
                    throw new Error(result.error || 'Could not send message.');
                }
            } catch (err) {
                // Fall through to static fallback if PHP backend is unavailable
                console.warn('PHP endpoint unavailable, using static message fallback:', err);
            }
        }

        // Static / file:// fallback: save locally & open mailto draft option
        try {
            const saved = JSON.parse(localStorage.getItem('cacious_contact_drafts') || '[]');
            saved.push({ ...payload, createdAt: new Date().toISOString() });
            localStorage.setItem('cacious_contact_drafts', JSON.stringify(saved));
        } catch (_) {
            // Ignore storage errors
        }

        if (successMessage) {
            successMessage.textContent = 'Message saved! Opening your email client to send directly to caciousawuah678@gmail.com...';
            successMessage.classList.add('show');
            setTimeout(() => successMessage.classList.remove('show'), 5000);
        }
        const subject = encodeURIComponent(`Portfolio Inquiry from ${payload.name}`);
        const body = encodeURIComponent(`Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`);
        window.location.href = `mailto:caciousawuah678@gmail.com?subject=${subject}&body=${body}`;
        contactForm.reset();
    });
}

// ==========================================
// 3. GITHUB & PORTFOLIO PROJECTS ENGINE
// ==========================================
const GITHUB_USERNAME = 'Caciousawuah';

const CURATED_PROJECTS = [
    {
        id: 'GPPMS',
        name: 'GPPMS',
        title: 'Group Project Participation & Monitoring System (GPPMS)',
        category: 'featured',
        categories: ['featured', 'webapp'],
        badge: 'Featured • Software Eng',
        description: 'A web-based student collaboration and accountability platform designed by five team members for Software Engineering to track individual participation, tasks, and contributions in group assignments.',
        image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=700&auto=format&fit=crop',
        tags: ['JavaScript', 'CSS3', 'HTML5', 'Firebase', 'Node.js'],
        repoUrl: 'https://github.com/Caciousawuah/GPPMS',
        liveUrl: 'https://caciousawuah.github.io/GPPMS/',
        updated: '2026-12-17'
    },
    {
        id: 'CaciousBibleQuiz',
        name: 'CaciousBibleQuiz',
        title: 'Cacious Bible Quiz',
        category: 'featured',
        categories: ['featured', 'quiz', 'webapp'],
        badge: 'Live App',
        description: 'An interactive Bible quiz application inspiring young people to read, test, and understand scripture with multiple levels, real-time scoring, and Firebase integration.',
        image: 'static/multimedia/CaciousBibleQuiz.jpeg',
        tags: ['TypeScript', 'Vite', 'Firebase', 'HTML5', 'CSS3'],
        repoUrl: 'https://github.com/Caciousawuah/CaciousBibleQuiz',
        liveUrl: 'https://ais-pre-nj5dhp52ol5m7axmszfnmp-141304443884.europe-west2.run.app',
        updated: '2026-04-06'
    },
    {
        id: 'QUIZ_HUB',
        name: 'QUIZ_HUB',
        title: 'Quiz Hub (Bible Study)',
        category: 'quiz',
        categories: ['featured', 'quiz', 'webapp'],
        badge: 'Live Pages',
        description: 'A Bible knowledge quiz and study hub enabling students to select specific Bible books of interest and test their knowledge individually or with friends.',
        image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=700&auto=format&fit=crop',
        tags: ['JavaScript', 'HTML5', 'CSS3'],
        repoUrl: 'https://github.com/Caciousawuah/QUIZ_HUB',
        liveUrl: 'https://caciousawuah.github.io/QUIZ_HUB/',
        updated: '2026-05-02'
    },
    {
        id: 'Erico_Enterprise',
        name: 'Erico_Enterprise',
        title: 'Erico Enterprise Website',
        category: 'webapp',
        categories: ['webapp'],
        badge: 'Client Website',
        description: 'A dedicated business website crafted for Erico Enterprise to showcase products, company details, and services online.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=700&auto=format&fit=crop',
        tags: ['Web Design', 'HTML5', 'CSS3'],
        repoUrl: 'https://github.com/Caciousawuah/Erico_Enterprise',
        liveUrl: '',
        updated: '2026-10-08'
    },
    {
        id: 'COPQUIZ_HUB',
        name: 'COPQUIZ_HUB',
        title: 'COP Quiz Hub',
        category: 'quiz',
        categories: ['quiz', 'webapp'],
        badge: 'Quiz App',
        description: 'An interactive quiz application covering key milestones and history of the Church of Pentecost.',
        image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=700&auto=format&fit=crop',
        tags: ['Web App', 'AI Studio'],
        repoUrl: 'https://github.com/Caciousawuah/COPQUIZ_HUB',
        liveUrl: '',
        updated: '2026-06-13'
    },
    {
        id: 'EC_Voters_Registration',
        name: 'EC_Voters_Registration',
        title: 'EC Voters Registration System',
        category: 'webapp',
        categories: ['webapp', 'academic'],
        badge: 'Civic System',
        description: 'A web-based Electoral Commission voters registration workflow and record management project.',
        image: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?q=80&w=700&auto=format&fit=crop',
        tags: ['Web App', 'Registration'],
        repoUrl: 'https://github.com/Caciousawuah/EC_Voters_Registration',
        liveUrl: '',
        updated: '2026-06-12'
    },
    {
        id: 'quizmaster_ghana',
        name: 'quizmaster_ghana',
        title: 'QuizMaster Ghana',
        category: 'quiz',
        categories: ['quiz', 'webapp'],
        badge: 'Multi-Page App',
        description: 'A multi-page educational quiz site featuring Bible, History, Quiz, Study Resources, and Results pages.',
        image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=700&auto=format&fit=crop',
        tags: ['HTML5', 'CSS3', 'Education'],
        repoUrl: 'https://github.com/Caciousawuah/quizmaster_ghana',
        liveUrl: '',
        updated: '2026-03-07'
    },
    {
        id: 'awuahweb',
        name: 'awuahweb',
        title: 'Awuah Web (awuahfylo.com)',
        category: 'webapp',
        categories: ['webapp'],
        badge: 'Brand Web',
        description: 'Responsive front-end web experience configured with custom domain (awuahfylo.com), custom styling, and interactive JavaScript.',
        image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=700&auto=format&fit=crop',
        tags: ['HTML5', 'CSS3', 'JavaScript'],
        repoUrl: 'https://github.com/Caciousawuah/awuahweb',
        liveUrl: '',
        updated: '2025-11-28'
    },
    {
        id: 'file-manager',
        name: 'file-manager',
        title: 'Web File Manager',
        category: 'academic',
        categories: ['academic', 'webapp'],
        badge: 'Utility',
        description: 'A focused web utility designed to organize, browse, and manage files cleanly.',
        image: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=700&auto=format&fit=crop',
        tags: ['Web Utility', 'File UI'],
        repoUrl: 'https://github.com/Caciousawuah/file-manager',
        liveUrl: '',
        updated: '2025-11-13'
    },
    {
        id: 'elit-web-project',
        name: 'elit-web-project',
        title: 'Elit Web Project',
        category: 'webapp',
        categories: ['webapp', 'academic'],
        badge: 'Live Pages',
        description: 'A foundational cloud-storage style web project built from scratch while mastering HTML5, CSS3, and DOM JavaScript.',
        image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=700&auto=format&fit=crop',
        tags: ['HTML5', 'CSS3', 'JavaScript'],
        repoUrl: 'https://github.com/Caciousawuah/elit-web-project',
        liveUrl: 'https://caciousawuah.github.io/elit-web-project/',
        updated: '2025-11-12'
    },
    {
        id: 'caciousfylo',
        name: 'caciousfylo',
        title: 'Cacious Fylo Landing',
        category: 'academic',
        categories: ['academic'],
        badge: 'Foundation',
        description: 'Beginner responsive UI layout project exploring clean flexbox/grid structure and dark-theme aesthetics.',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=700&auto=format&fit=crop',
        tags: ['HTML5', 'CSS3', 'UI Practice'],
        repoUrl: 'https://github.com/Caciousawuah/caciousfylo',
        liveUrl: '',
        updated: '2025-11-12'
    },
    {
        id: 'Caciousawuah',
        name: 'Caciousawuah',
        title: 'Python & IT Coursework',
        category: 'academic',
        categories: ['academic'],
        badge: 'Python',
        description: 'Python scripts and USTED Information Technology coursework exercises (5240100035ITEA) covering programming fundamentals.',
        image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=700&auto=format&fit=crop',
        tags: ['Python', 'USTED IT'],
        repoUrl: 'https://github.com/Caciousawuah/Caciousawuah',
        liveUrl: '',
        updated: '2025-04-13'
    },
    {
        id: 'Personal-Portfolio',
        name: 'Personal-Portfolio',
        title: 'Cacious Portfolio Site',
        category: 'featured',
        categories: ['featured', 'webapp'],
        badge: 'Active Site',
        description: 'This full-featured portfolio platform built with Glassmorphism CSS, TypeScript/JS, IndexedDB Multimedia Studio, and PHP & SQLite backend support.',
        image: 'static/multimedia/profile.jpg',
        tags: ['HTML5', 'PHP', 'SQLite', 'JavaScript'],
        repoUrl: 'https://github.com/Caciousawuah/CaciousPortfoiosite',
        liveUrl: window.PORTFOLIO_PHP_MODE ? 'index.php' : 'index.html',
        updated: '2026-12-17'
    },
    {
        id: 'Church-Management-System',
        name: 'Church-Management-System',
        title: 'Church Management System',
        category: 'progress',
        categories: ['progress'],
        badge: 'In Progress',
        description: 'A digital platform for managing church membership, activities, finance, and attendance. Currently in active architecture & development.',
        image: 'https://images.unsplash.com/photo-1438283173091-5dbf5c5a3206?q=80&w=700&auto=format&fit=crop',
        tags: ['PHP', 'MySQL', 'Tailwind CSS'],
        repoUrl: '',
        liveUrl: '',
        isSoon: true,
        updated: 'Active'
    }
];

function createProjectCardElement(proj) {
    const card = document.createElement('div');
    card.className = 'card';

    const imgWrap = document.createElement('div');
    imgWrap.className = 'card-img-wrapper';
    const img = document.createElement('img');
    img.src = proj.image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=700&auto=format&fit=crop';
    img.alt = proj.title;
    img.loading = 'lazy';
    img.onerror = () => {
        img.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=700&auto=format&fit=crop';
    };
    imgWrap.appendChild(img);

    const body = document.createElement('div');
    body.className = 'card-body';

    const metaRow = document.createElement('div');
    metaRow.className = 'card-meta-row';

    const badge = document.createElement('span');
    badge.className = proj.isSoon ? 'badge badge-soon' : 'badge';
    badge.textContent = proj.badge || 'GitHub Repo';
    metaRow.appendChild(badge);

    if (proj.updated) {
        const dateEl = document.createElement('span');
        dateEl.className = 'repo-date';
        dateEl.textContent = proj.updated;
        metaRow.appendChild(dateEl);
    }

    const h3 = document.createElement('h3');
    h3.textContent = proj.title;

    const p = document.createElement('p');
    p.textContent = proj.description;

    const tagsDiv = document.createElement('div');
    tagsDiv.className = 'tech-tags';
    (proj.tags || []).forEach((tag) => {
        const span = document.createElement('span');
        span.textContent = tag;
        tagsDiv.appendChild(span);
    });

    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'card-actions';

    if (proj.liveUrl) {
        const liveBtn = document.createElement('a');
        liveBtn.href = proj.liveUrl;
        if (proj.liveUrl.startsWith('http')) {
            liveBtn.target = '_blank';
            liveBtn.rel = 'noopener noreferrer';
        }
        liveBtn.className = 'btn';
        liveBtn.innerHTML = '<i class="fas fa-external-link-alt"></i> Live';
        actionsDiv.appendChild(liveBtn);
    }

    if (proj.repoUrl) {
        const repoBtn = document.createElement('a');
        repoBtn.href = proj.repoUrl;
        repoBtn.target = '_blank';
        repoBtn.rel = 'noopener noreferrer';
        repoBtn.className = proj.liveUrl ? 'btn-outline' : 'btn';
        repoBtn.innerHTML = '<i class="fab fa-github"></i> GitHub';
        actionsDiv.appendChild(repoBtn);
    }

    if (proj.isSoon && !proj.liveUrl && !proj.repoUrl) {
        const soonBtn = document.createElement('span');
        soonBtn.className = 'btn';
        soonBtn.style.background = '#334155';
        soonBtn.style.opacity = '0.75';
        soonBtn.style.cursor = 'default';
        soonBtn.innerHTML = '<i class="fas fa-lock"></i> Coming Soon';
        actionsDiv.appendChild(soonBtn);
    }

    body.append(metaRow, h3, p, tagsDiv, actionsDiv);
    card.append(imgWrap, body);
    return card;
}

const projectsGrid = document.getElementById('projectsGrid');
if (projectsGrid) {
    let activeProjects = [...CURATED_PROJECTS];
    let currentFilter = 'all';
    let currentQuery = '';

    const searchInput = document.getElementById('projectSearch');
    const filterButtons = document.querySelectorAll('.filter-pill[data-filter]');
    const syncBtn = document.getElementById('syncGithubBtn');
    const syncStatus = document.getElementById('syncStatus');

    function renderProjects() {
        projectsGrid.innerHTML = '';
        const filtered = activeProjects.filter((proj) => {
            const matchesFilter =
                currentFilter === 'all' ||
                (proj.categories && proj.categories.includes(currentFilter));
            const q = currentQuery.toLowerCase();
            const matchesSearch =
                !q ||
                proj.title.toLowerCase().includes(q) ||
                proj.description.toLowerCase().includes(q) ||
                (proj.tags || []).some((t) => t.toLowerCase().includes(q));
            return matchesFilter && matchesSearch;
        });

        if (filtered.length === 0) {
            const empty = document.createElement('p');
            empty.className = 'section-desc';
            empty.style.gridColumn = '1 / -1';
            empty.textContent = 'No matching projects found for your filter.';
            projectsGrid.appendChild(empty);
            return;
        }

        filtered.forEach((proj) => {
            projectsGrid.appendChild(createProjectCardElement(proj));
        });
    }

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter || 'all';
            renderProjects();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentQuery = e.target.value.trim();
            renderProjects();
        });
    }

    if (syncBtn) {
        syncBtn.addEventListener('click', async () => {
            syncBtn.disabled = true;
            const origText = syncBtn.innerHTML;
            syncBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Syncing...';
            try {
                const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`);
                if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
                const repos = await res.json();

                const knownNames = new Set(activeProjects.map((p) => p.name.toLowerCase()));
                let addedCount = 0;

                repos.forEach((repo) => {
                    const existing = activeProjects.find((p) => p.name.toLowerCase() === repo.name.toLowerCase());
                    const updatedDate = (repo.pushed_at || repo.updated_at || '').slice(0, 10);
                    if (existing) {
                        if (updatedDate) existing.updated = updatedDate;
                        if (repo.description && existing.description.length < 20) {
                            existing.description = repo.description;
                        }
                    } else if (!knownNames.has(repo.name.toLowerCase())) {
                        addedCount++;
                        activeProjects.unshift({
                            id: repo.name,
                            name: repo.name,
                            title: repo.name.replace(/[_-]+/g, ' '),
                            category: 'webapp',
                            categories: ['webapp'],
                            badge: repo.language || 'GitHub Repo',
                            description: repo.description || `Public repository by ${GITHUB_USERNAME} on GitHub.`,
                            image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=700&auto=format&fit=crop',
                            tags: [repo.language || 'Code', 'GitHub'],
                            repoUrl: repo.html_url,
                            liveUrl: repo.homepage && repo.homepage.startsWith('http') && !repo.homepage.endsWith('.git') ? repo.homepage : '',
                            updated: updatedDate
                        });
                    }
                });

                renderProjects();
                if (syncStatus) {
                    syncStatus.textContent = `Synced ${repos.length} repositories from github.com/${GITHUB_USERNAME} (${addedCount} new added).`;
                }
                showToast(`Synced ${repos.length} GitHub repositories!`);
            } catch (err) {
                if (syncStatus) {
                    syncStatus.textContent = 'Offline or rate-limited — showing all 12 cached GitHub projects.';
                }
                showToast('Could not reach GitHub API right now.');
            } finally {
                syncBtn.disabled = false;
                syncBtn.innerHTML = origText;
            }
        });
    }

    renderProjects();
}

// ==========================================
// 4. DYNAMIC MULTIMEDIA STUDIO (INDEXEDDB + MANIFEST + PHP)
// ==========================================
const mediaGalleryGrid = document.getElementById('mediaGalleryGrid');

if (mediaGalleryGrid) {
    const DB_NAME = 'CaciousMediaDB';
    const STORE_NAME = 'mediaItems';
    const DEFAULT_MEDIA = [
        {
            id: 'default-developer-avatar',
            title: 'Developer Avatar Illustration',
            type: 'image',
            src: 'static/multimedia/developer-avatar.jpg',
            objectPosition: 'center 12%',
            description: 'Developer portrait featured in the portfolio multimedia showcase.',
            sourceLabel: 'Built-in Asset',
            removable: false
        },
        {
            id: 'default-profile-jpg',
            title: 'Portrait & Hero Backdrop',
            type: 'image',
            src: 'static/multimedia/profile.jpg',
            objectPosition: 'center 72%',
            description: 'Primary portrait photograph used for the portfolio hero section and About page.',
            sourceLabel: 'Built-in Asset',
            removable: false
        },
        {
            id: 'default-biblequiz-jpeg',
            title: 'Cacious Bible Quiz Flyer',
            type: 'image',
            src: 'static/multimedia/CaciousBibleQuiz.jpeg',
            description: 'Promotional graphic design for the Cacious Bible Quiz web application.',
            sourceLabel: 'Built-in Asset',
            removable: false
        }
    ];

    let activeMediaFilter = 'all';
    let objectUrlsToRevoke = [];

    function openMediaDB() {
        return new Promise((resolve, reject) => {
            if (!window.indexedDB) {
                reject(new Error('IndexedDB unavailable'));
                return;
            }
            const req = indexedDB.open(DB_NAME, 1);
            req.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    db.createObjectStore(STORE_NAME, { keyPath: 'id' });
                }
            };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    }

    async function getAllStoredMedia() {
        try {
            const db = await openMediaDB();
            return await new Promise((resolve, reject) => {
                const tx = db.transaction(STORE_NAME, 'readonly');
                const store = tx.objectStore(STORE_NAME);
                const req = store.getAll();
                req.onsuccess = () => resolve(req.result || []);
                req.onerror = () => reject(req.error);
            });
        } catch (_) {
            return [];
        }
    }

    async function saveStoredMedia(item) {
        const db = await openMediaDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            const store = tx.objectStore(STORE_NAME);
            const req = store.put(item);
            req.onsuccess = () => resolve();
            req.onerror = () => reject(req.error);
        });
    }

    async function deleteStoredMedia(id) {
        const db = await openMediaDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            const store = tx.objectStore(STORE_NAME);
            const req = store.delete(id);
            req.onsuccess = () => resolve();
            req.onerror = () => reject(req.error);
        });
    }

    async function fetchServerManifest() {
        if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') {
            return [];
        }
        try {
            const res = await fetch('static/multimedia/media.json?t=' + Date.now());
            if (!res.ok) return [];
            const data = await res.json();
            return Array.isArray(data) ? data : [];
        } catch (_) {
            return [];
        }
    }

    function detectMediaType(fileOrUrl, explicitType) {
        if (explicitType && explicitType !== 'auto') return explicitType;
        if (typeof fileOrUrl !== 'string') {
            if (fileOrUrl.type.startsWith('video/')) return 'video';
            if (fileOrUrl.type.startsWith('audio/')) return 'audio';
            return 'image';
        }
        const lower = fileOrUrl.toLowerCase().split('?')[0];
        if (/\.(mp4|webm|mov|m4v|ogg)$/.test(lower)) return 'video';
        if (/\.(mp3|wav|m4a|aac|flac)$/.test(lower)) return 'audio';
        return 'image';
    }

    const lightboxModal = document.getElementById('mediaLightbox');
    const lightboxMediaWrap = document.getElementById('lightboxMediaWrap');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxClose = document.getElementById('lightboxClose');

    function openLightbox(item, resolvedSrc) {
        if (!lightboxModal || !lightboxMediaWrap) return;
        lightboxMediaWrap.innerHTML = '';
        if (lightboxTitle) lightboxTitle.textContent = item.title || 'Media Preview';

        if (item.type === 'video') {
            const video = document.createElement('video');
            video.src = resolvedSrc;
            video.controls = true;
            video.autoplay = true;
            lightboxMediaWrap.appendChild(video);
        } else if (item.type === 'audio') {
            const audio = document.createElement('audio');
            audio.src = resolvedSrc;
            audio.controls = true;
            audio.autoplay = true;
            lightboxMediaWrap.appendChild(audio);
        } else {
            const img = document.createElement('img');
            img.src = resolvedSrc;
            img.alt = item.title || 'Preview';
            lightboxMediaWrap.appendChild(img);
        }

        lightboxModal.classList.add('open');
    }

    if (lightboxClose && lightboxModal) {
        lightboxClose.addEventListener('click', () => {
            lightboxModal.classList.remove('open');
            if (lightboxMediaWrap) lightboxMediaWrap.innerHTML = '';
        });
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) {
                lightboxModal.classList.remove('open');
                if (lightboxMediaWrap) lightboxMediaWrap.innerHTML = '';
            }
        });
    }

    async function renderMediaGallery() {
        objectUrlsToRevoke.forEach((u) => URL.revokeObjectURL(u));
        objectUrlsToRevoke = [];

        const [storedItems, manifestItems] = await Promise.all([
            getAllStoredMedia(),
            fetchServerManifest()
        ]);

        // Combine: Server-injected (if PHP) / manifest items + IndexedDB items + defaults (deduplicated by src)
        const serverInjected = Array.isArray(window.SERVER_MEDIA_ITEMS) ? window.SERVER_MEDIA_ITEMS : [];
        const combined = [];
        const seenSrc = new Set();

        const pushUnique = (item) => {
            const key = item.id || item.src;
            if (item.src && seenSrc.has(item.src)) return;
            if (item.src) seenSrc.add(item.src);
            combined.push(item);
        };

        storedItems.slice().reverse().forEach(pushUnique);
        serverInjected.forEach(pushUnique);
        manifestItems.forEach(pushUnique);
        DEFAULT_MEDIA.forEach(pushUnique);

        const filtered = combined.filter((item) => {
            if (activeMediaFilter === 'all') return true;
            return item.type === activeMediaFilter;
        });

        const countEl = document.getElementById('mediaCountBadge');
        if (countEl) {
            countEl.textContent = `${filtered.length} item${filtered.length === 1 ? '' : 's'}`;
        }

        mediaGalleryGrid.innerHTML = '';

        if (filtered.length === 0) {
            const empty = document.createElement('p');
            empty.className = 'section-desc';
            empty.style.gridColumn = '1 / -1';
            empty.textContent = 'No media items in this category yet. Upload a picture or video above!';
            mediaGalleryGrid.appendChild(empty);
            return;
        }

        filtered.forEach((item) => {
            const card = document.createElement('div');
            card.className = 'media-card';

            let resolvedSrc = item.src || '';
            if (item.blob instanceof Blob) {
                resolvedSrc = URL.createObjectURL(item.blob);
                objectUrlsToRevoke.push(resolvedSrc);
            }

            const previewBox = document.createElement('div');
            previewBox.className = 'media-preview-box';

            const badge = document.createElement('span');
            badge.className = 'media-type-badge';
            badge.textContent = item.type.toUpperCase();
            previewBox.appendChild(badge);

            if (item.type === 'video') {
                const video = document.createElement('video');
                video.src = resolvedSrc;
                video.controls = true;
                video.preload = 'metadata';
                previewBox.appendChild(video);
            } else if (item.type === 'audio') {
                const audio = document.createElement('audio');
                audio.src = resolvedSrc;
                audio.controls = true;
                previewBox.appendChild(audio);
            } else {
                const img = document.createElement('img');
                img.src = resolvedSrc;
                img.alt = item.title || 'Media Item';
                img.loading = 'lazy';
                img.style.cursor = 'pointer';
                if (item.objectPosition) {
                    img.style.objectPosition = item.objectPosition;
                }
                img.addEventListener('click', () => openLightbox(item, resolvedSrc));
                previewBox.appendChild(img);
            }

            const body = document.createElement('div');
            body.className = 'media-card-body';

            const titleEl = document.createElement('div');
            titleEl.className = 'media-card-title';
            titleEl.textContent = item.title || 'Untitled Media';

            const descEl = document.createElement('p');
            descEl.className = 'media-desc';
            descEl.textContent = item.description || '';

            const actions = document.createElement('div');
            actions.className = 'media-card-actions';

            const expandBtn = document.createElement('button');
            expandBtn.type = 'button';
            expandBtn.className = 'btn-outline';
            expandBtn.innerHTML = '<i class="fas fa-expand"></i> View';
            expandBtn.addEventListener('click', () => openLightbox(item, resolvedSrc));
            actions.appendChild(expandBtn);

            if (item.storage === 'indexeddb') {
                const delBtn = document.createElement('button');
                delBtn.type = 'button';
                delBtn.className = 'btn-icon-danger';
                delBtn.innerHTML = '<i class="fas fa-trash"></i> Remove';
                delBtn.addEventListener('click', async () => {
                    await deleteStoredMedia(item.id);
                    showToast('Removed media from browser gallery.');
                    renderMediaGallery();
                });
                actions.appendChild(delBtn);
            } else if (item.storage === 'server' && window.PORTFOLIO_PHP_MODE) {
                const delBtn = document.createElement('button');
                delBtn.type = 'button';
                delBtn.className = 'btn-icon-danger';
                delBtn.innerHTML = '<i class="fas fa-trash"></i> Delete';
                delBtn.addEventListener('click', async () => {
                    const res = await fetch('multimedia.php', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ action: 'delete', id: item.id, src: item.src })
                    });
                    if (res.ok) {
                        window.location.reload();
                    } else {
                        showToast('Could not delete server media.');
                    }
                });
                actions.appendChild(delBtn);
            } else {
                const tag = document.createElement('span');
                tag.className = 'repo-date';
                tag.textContent = item.sourceLabel || 'Portfolio Media';
                actions.appendChild(tag);
            }

            body.append(titleEl, descEl, actions);
            card.append(previewBox, body);
            mediaGalleryGrid.appendChild(card);
        });
    }

    // Filter tabs
    document.querySelectorAll('.filter-pill[data-media-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-pill[data-media-filter]').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            activeMediaFilter = btn.dataset.mediaFilter || 'all';
            renderMediaGallery();
        });
    });

    // Mode tabs (Upload File vs Add URL/Path)
    const tabUploadBtn = document.getElementById('tabUploadBtn');
    const tabUrlBtn = document.getElementById('tabUrlBtn');
    const uploadPane = document.getElementById('uploadFilePane');
    const urlPane = document.getElementById('addUrlPane');

    if (tabUploadBtn && tabUrlBtn && uploadPane && urlPane) {
        tabUploadBtn.addEventListener('click', () => {
            tabUploadBtn.classList.add('active');
            tabUrlBtn.classList.remove('active');
            uploadPane.style.display = 'block';
            urlPane.style.display = 'none';
        });
        tabUrlBtn.addEventListener('click', () => {
            tabUrlBtn.classList.add('active');
            tabUploadBtn.classList.remove('active');
            urlPane.style.display = 'block';
            uploadPane.style.display = 'none';
        });
    }

    // File Upload + Drag & Drop
    const dropzone = document.getElementById('mediaDropzone');
    const fileInput = document.getElementById('mediaFileInput');
    const titleInput = document.getElementById('mediaTitleInput');
    const descInput = document.getElementById('mediaDescInput');

    async function handleSelectedFiles(fileList) {
        const files = Array.from(fileList || []);
        if (files.length === 0) return;

        const customTitle = titleInput ? titleInput.value.trim() : '';
        const customDesc = descInput ? descInput.value.trim() : '';

        if (window.PORTFOLIO_PHP_MODE) {
            // Upload directly to PHP server folder static/multimedia/
            for (const file of files) {
                const fd = new FormData();
                fd.append('media_file', file);
                fd.append('title', files.length === 1 && customTitle ? customTitle : file.name.replace(/\.[^.]+$/, ''));
                fd.append('description', customDesc || `Uploaded ${file.name}`);
                const res = await fetch('multimedia.php', { method: 'POST', body: fd });
                if (!res.ok) {
                    showToast(`Failed to upload ${file.name}`);
                    return;
                }
            }
            window.location.reload();
            return;
        }

        // Static HTML mode: persist blobs in IndexedDB
        for (const file of files) {
            const type = detectMediaType(file);
            const cleanName = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
            await saveStoredMedia({
                id: 'media-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
                title: files.length === 1 && customTitle ? customTitle : cleanName,
                description: customDesc || `Loaded ${type} (${(file.size / (1024 * 1024)).toFixed(2)} MB)`,
                type,
                blob: file,
                storage: 'indexeddb',
                createdAt: new Date().toISOString()
            });
        }

        if (titleInput) titleInput.value = '';
        if (descInput) descInput.value = '';
        if (fileInput) fileInput.value = '';
        showToast(`Loaded ${files.length} file${files.length > 1 ? 's' : ''} into your gallery!`);
        renderMediaGallery();
    }

    if (dropzone && fileInput) {
        dropzone.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', (e) => handleSelectedFiles(e.target.files));

        dropzone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropzone.classList.add('dragover');
        });
        dropzone.addEventListener('dragleave', () => {
            dropzone.classList.remove('dragover');
        });
        dropzone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropzone.classList.remove('dragover');
            handleSelectedFiles(e.dataTransfer.files);
        });
    }

    // Add via URL / Local Path Form
    const mediaUrlForm = document.getElementById('mediaUrlForm');
    if (mediaUrlForm) {
        mediaUrlForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const urlField = document.getElementById('mediaUrlInput');
            const urlTitle = document.getElementById('mediaUrlTitle');
            const urlType = document.getElementById('mediaUrlType');
            const urlDesc = document.getElementById('mediaUrlDesc');

            const src = urlField.value.trim();
            if (!src) return;
            const type = detectMediaType(src, urlType ? urlType.value : 'auto');
            const title = (urlTitle && urlTitle.value.trim()) || 'Linked Media';
            const description = (urlDesc && urlDesc.value.trim()) || 'Added via media URL or path.';

            if (window.PORTFOLIO_PHP_MODE) {
                const res = await fetch('multimedia.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ action: 'add_url', src, title, type, description })
                });
                if (res.ok) {
                    window.location.reload();
                    return;
                }
            }

            await saveStoredMedia({
                id: 'url-' + Date.now(),
                title,
                description,
                type,
                src,
                storage: 'indexeddb',
                createdAt: new Date().toISOString()
            });

            mediaUrlForm.reset();
            showToast('Media link added to your gallery!');
            renderMediaGallery();
        });
    }

    renderMediaGallery();
}
