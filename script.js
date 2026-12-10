// Standarddata (fungerar som databasens grundinnehåll)
const defaultData = {
    profile: {
        name: "Linda Bergman",
        aboutImg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
        bio: "Jag är en tvärvetenskaplig fotograf och visuell designer med över 8 års erfarenhet av att skapa tidlösa uttryck för varumärken, magasin och kulturinstitutioner. Mitt arbete kretsar kring naturligt ljus, minimalistisk komposition och starkt berättande."
    },
    projects: [
        {
            id: 1,
            title: "Nordisk Minimalism",
            category: "Arkitektur",
            image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
            description: "Fotodokumentation av skandinavisk betongarkitektur i gryningsljus."
        },
        {
            id: 2,
            title: "Porträtt av en familjemedlem",
            category: "Porträtt",
            image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80",
            description: "Studieporträtt med fokus på skuggspel och naturliga texturer."
        },
        {
            id: 3,
            title: "Aether Botanics",
            category: "Design",
            image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=800&q=80",
            description: "Visuell identitet, förpackningsdesign och produktfotografi."
        },
        {
            id: 4,
            title: "Naturens Tystnad",
            category: "Natur",
            image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80",
            description: "Landskapsserie fotograferad på mellanformat längs den svenska västkusten."
        },
        {
            id: 5,
            title: "Atelier Keramik",
            category: "Design",
            image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80",
            description: "Katalogdesign och art direction för samtida keramiker."
        },
        {
            id: 6,
            title: "Porträtt av en vän",
            category: "Porträtt",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
            description: "Dokumentär porträttserie av dansare inför premiären på Kungliga Operan."
        }
    ]
};

// Hämta state från localStorage eller använd standarddata
let appData = JSON.parse(localStorage.getItem('portfolioCMSData')) || structuredClone(defaultData);
let currentFilter = 'Alla';

function saveData() {
    localStorage.setItem('portfolioCMSData', JSON.stringify(appData));
    renderAll();
}

// Rendera hela sidan
function renderAll() {
    renderProfile();
    renderFilters();
    renderGallery();
    renderCMSList();
}

// Rendera profil & Om mig
function renderProfile() {
    document.getElementById('site-logo').textContent = appData.profile.name;
    document.getElementById('footer-name').textContent = appData.profile.name;
    document.getElementById('about-img').src = appData.profile.aboutImg;
    document.getElementById('about-img').alt = `Porträtt av ${appData.profile.name}`;
    document.getElementById('about-bio').textContent = appData.profile.bio;

    // Fyll i CMS-formuläret
    document.getElementById('cms-site-name').value = appData.profile.name;
    document.getElementById('cms-about-img').value = appData.profile.aboutImg;
    document.getElementById('cms-about-text').value = appData.profile.bio;
}

// Generera filterknappar dynamiskt utifrån befintliga kategorier
function renderFilters() {
    const filterContainer = document.getElementById('filter-buttons');
    const categories = ['Alla', ...new Set(appData.projects.map(p => p.category))];

    if (!categories.includes(currentFilter)) {
        currentFilter = 'Alla';
    }

    filterContainer.innerHTML = categories.map(cat => `
        <button type="button" class="filter-btn ${cat === currentFilter ? 'active' : ''}" data-category="${cat}" aria-pressed="${cat === currentFilter}">
            ${cat}
        </button>
    `).join('');

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            currentFilter = e.currentTarget.dataset.category;
            renderFilters();
            renderGallery();
        });
    });
}

// Rendera bildgalleri baserat på valt filter
function renderGallery() {
    const grid = document.getElementById('gallery-grid');
    const filtered = currentFilter === 'Alla'
        ? appData.projects
        : appData.projects.filter(p => p.category === currentFilter);

    if (filtered.length === 0) {
        grid.innerHTML = '<p style="color: var(--text-secondary);">Inga projekt hittades i denna kategori.</p>';
        return;
    }

    grid.innerHTML = filtered.map(project => `
        <article class="gallery-item">
            <button type="button" class="gallery-card-btn" data-id="${project.id}" aria-label="Öppna ${project.title} i bildvisning">
                <img src="${project.image}" alt="${project.title}" loading="lazy">
                <div class="item-overlay">
                    <span class="item-category">${project.category}</span>
                    <p class="item-title">${project.title}</p>
                </div>
            </button>
        </article>
    `).join('');

    attachGalleryEvents();
}

function attachGalleryEvents() {
    document.querySelectorAll('.gallery-card-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = Number(btn.dataset.id);
            openLightbox(id);
        });
    });
}

// Lightbox-funktioner
function openLightbox(id) {
    const project = appData.projects.find(p => p.id === id);
    if (!project) return;

    const lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.src = project.image;
    lightboxImg.alt = project.title;
    document.getElementById('lightbox-cat').textContent = project.category;
    document.getElementById('lightbox-title').textContent = project.title;
    document.getElementById('lightbox-desc').textContent = project.description || '';
    document.getElementById('lightbox').classList.add('open');
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('open');
}

document.getElementById('close-lightbox').addEventListener('click', closeLightbox);

document.getElementById('lightbox').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') {
        closeLightbox();
    }
});

// Statiskt kontaktformulär (simulerad sändning)
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const feedback = document.getElementById('form-feedback');
    feedback.style.display = 'block';
    e.target.reset();
    setTimeout(() => {
        feedback.style.display = 'none';
    }, 5000);
});

// --- CMS LOGIK ---
const cmsPanel = document.getElementById('cms-panel');
const openCmsBtn = document.getElementById('open-cms-btn');

function setCMSOpen(isOpen) {
    cmsPanel.classList.toggle('open', isOpen);
    openCmsBtn.setAttribute('aria-expanded', String(isOpen));
}

openCmsBtn.addEventListener('click', () => setCMSOpen(true));
document.getElementById('close-cms-btn').addEventListener('click', () => setCMSOpen(false));

// Kortkommando Alt + A och Escape för att stänga modal/panel
document.addEventListener('keydown', (e) => {
    if (e.altKey && e.key.toLowerCase() === 'a') {
        setCMSOpen(!cmsPanel.classList.contains('open'));
    } else if (e.key === 'Escape') {
        closeLightbox();
        setCMSOpen(false);
    }
});

// Lägg till nytt projekt
document.getElementById('cms-add-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const newProject = {
        id: Date.now(),
        title: document.getElementById('cms-title').value.trim(),
        category: document.getElementById('cms-category').value.trim(),
        image: document.getElementById('cms-image').value.trim(),
        description: document.getElementById('cms-desc').value.trim()
    };

    appData.projects.unshift(newProject);
    saveData();
    e.target.reset();
});

// Rendera lista över projekt i CMS
function renderCMSList() {
    const list = document.getElementById('cms-item-list');
    document.getElementById('cms-count').textContent = appData.projects.length;

    list.innerHTML = appData.projects.map(p => `
        <li>
            <span><strong>${p.title}</strong> (${p.category})</span>
            <button type="button" class="btn-delete" onclick="deleteProject(${p.id})">Ta bort</button>
        </li>
    `).join('');
}

// Ta bort projekt
window.deleteProject = function (id) {
    appData.projects = appData.projects.filter(p => p.id !== id);
    saveData();
};

// Spara profiländringar
document.getElementById('cms-about-form').addEventListener('submit', (e) => {
    e.preventDefault();
    appData.profile.name = document.getElementById('cms-site-name').value.trim();
    appData.profile.aboutImg = document.getElementById('cms-about-img').value.trim();
    appData.profile.bio = document.getElementById('cms-about-text').value.trim();
    saveData();
    alert('Profilen har uppdaterats!');
});

// Återställ standarddata
document.getElementById('reset-cms-btn').addEventListener('click', () => {
    if (confirm('Vill du återställa allt innehåll till originalet?')) {
        appData = structuredClone(defaultData);
        saveData();
    }
});

// Initiera sidan
renderAll();
