/**
 * OmniGallery — Multi-Layout Interactive Engine
 * Supporting 5 Layout Types: Bento Grid, Dynamic Masonry, 3D Coverflow, Filmstrip, Classic Grid
 */

document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------------
  // Comprehensive Gallery Dataset (18 Curated Artworks & Photos)
  // ------------------------------------------------------------------------
  const galleryData = [
    {
      id: 1,
      title: 'Neon Shinjuku Cyber Rain',
      category: 'cyberpunk',
      location: 'Tokyo, Japan',
      aspect: 'aspect-tall',
      bentoType: 'bento-large', // 2x2 hero card in Bento mode
      desc: 'Reflective neon signage and holographic rain puddles glowing across the electric alleyways of Shinjuku.',
      thumb: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=700&q=80',
      full: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1600&q=85',
      alt: 'Tokyo street in rain illuminated by colorful neon glow'
    },
    {
      id: 2,
      title: 'Alpine Glacial Reflection',
      category: 'nature',
      location: 'Dolomites, Italy',
      aspect: 'aspect-wide',
      bentoType: 'bento-wide', // 2x1 wide card
      desc: 'Crystal-clear glacial waters mirroring the majestic limestone jagged peaks of Lake Braies at dawn.',
      thumb: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=700&q=80',
      full: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=85',
      alt: 'Scenic mountain lake reflection during morning sunlight'
    },
    {
      id: 3,
      title: 'Minimalist Spiral Geometry',
      category: 'architecture',
      location: 'Vatican Contemporary',
      aspect: 'aspect-square',
      bentoType: 'bento-normal',
      desc: 'A seamless monochrome vortex of brutalist concrete architecture and rhythmic geometric curves.',
      thumb: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=80',
      full: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85',
      alt: 'Looking down into an artistic spiral staircase'
    },
    {
      id: 4,
      title: 'Shinkai Twilight Skyline',
      category: 'art',
      location: 'Makoto Shinkai Aesthetic',
      aspect: 'aspect-tall',
      bentoType: 'bento-tall', // 1x2 tall card
      desc: 'Towering cumulonimbus clouds ignited by the golden embers of a radiant anime twilight sky.',
      thumb: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=700&q=80',
      full: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1600&q=85',
      alt: 'Vibrant sunset cloudscape with brilliant twilight colors'
    },
    {
      id: 5,
      title: 'Positano Pastel Cliffs',
      category: 'urban',
      location: 'Amalfi Coast, Italy',
      aspect: 'aspect-wide',
      bentoType: 'bento-normal',
      desc: 'Sun-drenched pastel residences cascading dramatically down Mediterranean limestone sea cliffs.',
      thumb: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=700&q=80',
      full: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1600&q=85',
      alt: 'Panoramic coastal view of Positano on the Amalfi coast'
    },
    {
      id: 6,
      title: 'Holographic Cyber Megacity',
      category: 'cyberpunk',
      location: 'Neo-Hong Kong',
      aspect: 'aspect-square',
      bentoType: 'bento-normal',
      desc: 'Megastructure skyscrapers connected by glowing skybridges and towering interactive neon holograms.',
      thumb: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=700&q=80',
      full: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1600&q=85',
      alt: 'Futuristic city towers with neon illumination'
    },
    {
      id: 7,
      title: 'Arctic Aurora Borealis',
      category: 'nature',
      location: 'Tromsø, Norway',
      aspect: 'aspect-wide',
      bentoType: 'bento-wide',
      desc: 'Spectacular ribbons of emerald and violet northern lights dancing over snow-capped polar peaks.',
      thumb: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=700&q=80',
      full: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1600&q=85',
      alt: 'Green northern lights illuminating snowy mountain landscape'
    },
    {
      id: 8,
      title: 'Geometric Glass Skyscraper',
      category: 'architecture',
      location: 'London, UK',
      aspect: 'aspect-tall',
      bentoType: 'bento-tall',
      desc: 'Angular rhythmic glass facade reflecting the fast-moving clouds over a modern financial district.',
      thumb: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&q=80',
      full: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
      alt: 'Upward perspective of glass modern architecture skyscraper'
    },
    {
      id: 9,
      title: 'Sakura Kamikakushi Torii Gate',
      category: 'art',
      location: 'Kyoto, Japan',
      aspect: 'aspect-wide',
      bentoType: 'bento-normal',
      desc: 'Ancient vermilion wooden shrine gate framed by delicate cherry blossom petals and mountain fog.',
      thumb: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=700&q=80',
      full: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=85',
      alt: 'Scenic autumn view of a traditional temple in Kyoto'
    },
    {
      id: 10,
      title: 'Cappadocia Sunrise Balloons',
      category: 'urban',
      location: 'Göreme, Turkey',
      aspect: 'aspect-square',
      bentoType: 'bento-normal',
      desc: 'Hundreds of vibrant hot air balloons lifting off above volcanic fairy chimneys at golden dawn.',
      thumb: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=700&q=80',
      full: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85',
      alt: 'Hot air balloons floating above panoramic landscape at sunrise'
    },
    {
      id: 11,
      title: 'Cyberpunk Synth Alleyway',
      category: 'cyberpunk',
      location: 'Neo-Taipei',
      aspect: 'aspect-tall',
      bentoType: 'bento-large', // 2x2 featured card
      desc: 'Dystopian steam vents and glowing magenta cables threading between retrofuturistic cyber shops.',
      thumb: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=700&q=80',
      full: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=1600&q=85',
      alt: 'Neon lighted cyber alleyway'
    },
    {
      id: 12,
      title: 'Sahara Golden Dune Waves',
      category: 'nature',
      location: 'Merzouga, Morocco',
      aspect: 'aspect-wide',
      bentoType: 'bento-wide',
      desc: 'Wind-sculpted sand ripples glowing in deep amber and copper under the setting desert sun.',
      thumb: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=700&q=80',
      full: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1600&q=85',
      alt: 'Endless desert sand dunes under a clear blue sky'
    },
    {
      id: 13,
      title: 'Modern Cantilever Pavilion',
      category: 'architecture',
      location: 'Stockholm, Sweden',
      aspect: 'aspect-wide',
      bentoType: 'bento-normal',
      desc: 'Seamless indoor-outdoor architecture with clean horizontal cantilever rooflines and ambient glass lighting.',
      thumb: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80',
      full: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
      alt: 'Luxury contemporary house with ambient garden lighting'
    },
    {
      id: 14,
      title: 'Golden Hour Railroad Crossing',
      category: 'art',
      location: '5 Centimeters per Second',
      aspect: 'aspect-tall',
      bentoType: 'bento-tall',
      desc: 'The iconic acoustic crossing bell ringing as the electric train speeds through a sea of golden summer light.',
      thumb: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=700&q=80',
      full: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1600&q=85',
      alt: 'Japanese train tracks at golden hour'
    },
    {
      id: 15,
      title: 'Misty Redwood Forest Canopy',
      category: 'nature',
      location: 'Oregon, USA',
      aspect: 'aspect-tall',
      bentoType: 'bento-normal',
      desc: 'Majestic ancient redwoods piercing through heavy morning fog, filtering ethereal rays of sun.',
      thumb: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=700&q=80',
      full: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=85',
      alt: 'Lush green forest path bathed in soft rays of morning sun'
    },
    {
      id: 16,
      title: 'Overgrown Ancient Citadel',
      category: 'art',
      location: 'Laputa Concept',
      aspect: 'aspect-square',
      bentoType: 'bento-normal',
      desc: 'Colossal stone towers entwined with thousand-year-old banyan roots and floating moss.',
      thumb: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=700&q=80',
      full: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1600&q=85',
      alt: 'Ancient citadel ruins overgrown with vegetation'
    },
    {
      id: 17,
      title: 'Parametric Concrete Bridge',
      category: 'architecture',
      location: 'Zaha Hadid Design',
      aspect: 'aspect-wide',
      bentoType: 'bento-wide',
      desc: 'Sculptural fluid concrete archway designed through computational parametric algorithms.',
      thumb: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=700&q=80',
      full: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=85',
      alt: 'Curvilinear futuristic urban concrete structure'
    },
    {
      id: 18,
      title: 'Floating Paper Lantern Festival',
      category: 'urban',
      location: 'Chiang Mai, Thailand',
      aspect: 'aspect-tall',
      bentoType: 'bento-normal',
      desc: 'Thousands of incandescent paper sky lanterns ascending together into the deep indigo night sky.',
      thumb: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=700&q=80',
      full: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1600&q=85',
      alt: 'Thousands of lanterns floating into the night sky'
    }
  ];

  // ------------------------------------------------------------------------
  // Application State
  // ------------------------------------------------------------------------
  let currentLayout = 'bento'; // 'bento', 'masonry', 'coverflow', 'filmstrip', 'grid'
  let activeCategory = 'all';
  let searchQuery = '';
  let filteredImages = [...galleryData];
  let coverflowIndex = 0;
  let lightboxIndex = 0;

  // ------------------------------------------------------------------------
  // DOM Elements
  // ------------------------------------------------------------------------
  const galleryContainer = document.getElementById('galleryContainer');
  const galleryStatus = document.getElementById('galleryStatus');
  const layoutHint = document.getElementById('layoutHint');
  const layoutBtns = document.querySelectorAll('.layout-btn');
  const catBtns = document.querySelectorAll('.cat-btn');
  const searchInput = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const effectSelect = document.getElementById('effectSelect');
  const searchBox = document.querySelector('.search-box');

  // Coverflow specific controls
  const coverflowControls = document.getElementById('coverflowControls');
  const cfPrevBtn = document.getElementById('cfPrevBtn');
  const cfNextBtn = document.getElementById('cfNextBtn');
  const cfIndicator = document.getElementById('cfIndicator');

  // Lightbox elements
  const lightbox = document.getElementById('lightbox');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxImageWrap = document.querySelector('.lightbox-image-wrap');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxCategory = document.getElementById('lightboxCategory');
  const lightboxLocation = document.getElementById('lightboxLocation');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxThumbs = document.getElementById('lightboxThumbs');
  const lightboxFullscreen = document.getElementById('lightboxFullscreen');

  // ------------------------------------------------------------------------
  // Layout Management Engine
  // ------------------------------------------------------------------------
  const layoutTitles = {
    bento: 'Bento Grid Mode (Asymmetric Spotlight Layout)',
    masonry: 'Dynamic Masonry Wall (Fluid Pinterest Columns)',
    coverflow: '3D Coverflow Mode (Interactive Apple 3D Carousel)',
    filmstrip: 'Filmstrip Reel Mode (Horizontal Cinematic Snap)',
    grid: 'Classic Grid Mode (Uniform Responsive Cards)'
  };

  function setLayout(layoutName) {
    currentLayout = layoutName;

    // Update active button state
    layoutBtns.forEach(btn => {
      const isAct = btn.dataset.layout === layoutName;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', isAct);
    });

    // Update container classes
    galleryContainer.className = `gallery-container layout-${layoutName}`;
    layoutHint.textContent = `Layout: ${layoutTitles[layoutName]}`;

    // Coverflow controls toggle
    if (layoutName === 'coverflow') {
      coverflowControls.style.display = 'flex';
      coverflowIndex = Math.floor(filteredImages.length / 2);
    } else {
      coverflowControls.style.display = 'none';
    }

    renderGallery();
  }

  layoutBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      setLayout(btn.dataset.layout);
    });
  });

  // ------------------------------------------------------------------------
  // Category Counts
  // ------------------------------------------------------------------------
  function updateCategoryCounts() {
    const counts = { all: galleryData.length, cyberpunk: 0, nature: 0, architecture: 0, art: 0, urban: 0 };
    galleryData.forEach(item => {
      if (counts[item.category] !== undefined) counts[item.category]++;
    });
    Object.keys(counts).forEach(k => {
      const el = document.getElementById(`count-${k}`);
      if (el) el.textContent = counts[k];
    });
  }

  // ------------------------------------------------------------------------
  // Render Gallery Cards
  // ------------------------------------------------------------------------
  function renderGallery() {
    galleryContainer.innerHTML = '';

    if (filteredImages.length === 0) {
      galleryContainer.innerHTML = `
        <div class="no-results">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            <line x1="8" y1="11" x2="14" y2="11"></line>
          </svg>
          <h3>No matching works found</h3>
          <p>Try refining your search keyword or selecting a different category filter.</p>
          <button class="reset-filter-btn" id="resetBtn">Reset All Filters</button>
        </div>
      `;
      const resetBtn = document.getElementById('resetBtn');
      if (resetBtn) resetBtn.addEventListener('click', resetFilters);
      galleryStatus.textContent = 'Showing 0 works';
      return;
    }

    galleryStatus.textContent = `Showing ${filteredImages.length} of ${galleryData.length} works`;

    // Render cards
    filteredImages.forEach((item, index) => {
      const card = document.createElement('article');
      card.className = `gallery-card ${item.aspect} ${item.bentoType}`;
      card.dataset.index = index;
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `View ${item.title}`);

      card.innerHTML = `
        <div class="card-media">
          <span class="card-tag-pill">${item.category}</span>
          <span class="card-loc-pill">📍 ${item.location}</span>
          <div class="card-sheen"></div>
          <img class="card-img" src="${item.thumb}" alt="${item.alt}" loading="lazy" />
          <div class="card-overlay">
            <h3 class="card-title">${item.title}</h3>
            <p class="card-desc">${item.desc}</p>
            <span class="card-expand-link">
              Expand View
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M5 12h14m-7-7 7 7-7 7"/>
              </svg>
            </span>
          </div>
        </div>
      `;

      // 3D Mouse Tilt Micro-Interaction (for desktop)
      card.addEventListener('mousemove', (e) => handleCardTilt(e, card));
      card.addEventListener('mouseleave', () => resetCardTilt(card));

      // Click or keyboard trigger to open lightbox or select in coverflow
      card.addEventListener('click', () => {
        if (currentLayout === 'coverflow') {
          if (coverflowIndex !== index) {
            coverflowIndex = index;
            updateCoverflowPositions();
            return;
          }
        }
        openLightbox(index);
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(index);
        }
      });

      galleryContainer.appendChild(card);
    });

    if (currentLayout === 'coverflow') {
      updateCoverflowPositions();
    }
  }

  // ------------------------------------------------------------------------
  // 3D Perspective Tilt on Mousemove
  // ------------------------------------------------------------------------
  function handleCardTilt(e, card) {
    if (currentLayout === 'coverflow') return; // Coverflow uses fixed 3D transforms

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -7;
    const rotateY = ((x - centerX) / centerX) * 7;

    card.style.transform = `perspective(800px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;

    // Sheen spotlight
    card.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
    card.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
  }

  function resetCardTilt(card) {
    if (currentLayout === 'coverflow') return;
    card.style.transform = '';
  }

  // ------------------------------------------------------------------------
  // 3D Coverflow Interactive Engine
  // ------------------------------------------------------------------------
  function updateCoverflowPositions() {
    const cards = galleryContainer.querySelectorAll('.gallery-card');
    cards.forEach((card, idx) => {
      // Clear old coverflow classes
      card.className = `gallery-card ${filteredImages[idx].aspect} ${filteredImages[idx].bentoType}`;

      const offset = idx - coverflowIndex;

      if (offset === 0) {
        card.classList.add('cf-active');
      } else if (offset === -1) {
        card.classList.add('cf-left-1');
      } else if (offset === -2) {
        card.classList.add('cf-left-2');
      } else if (offset === 1) {
        card.classList.add('cf-right-1');
      } else if (offset === 2) {
        card.classList.add('cf-right-2');
      } else {
        card.classList.add('cf-hidden');
      }
    });

    cfIndicator.textContent = `${coverflowIndex + 1} / ${filteredImages.length}`;
  }

  function coverflowNext() {
    if (coverflowIndex < filteredImages.length - 1) {
      coverflowIndex++;
      updateCoverflowPositions();
    }
  }

  function coverflowPrev() {
    if (coverflowIndex > 0) {
      coverflowIndex--;
      updateCoverflowPositions();
    }
  }

  cfNextBtn.addEventListener('click', coverflowNext);
  cfPrevBtn.addEventListener('click', coverflowPrev);

  // Mouse wheel navigation in coverflow mode
  galleryContainer.addEventListener('wheel', (e) => {
    if (currentLayout !== 'coverflow') return;
    e.preventDefault();
    if (e.deltaY > 0) {
      coverflowNext();
    } else {
      coverflowPrev();
    }
  }, { passive: false });

  // ------------------------------------------------------------------------
  // Filtering & Search Engine
  // ------------------------------------------------------------------------
  function applyFilters() {
    filteredImages = galleryData.filter(item => {
      const matchesCategory = (activeCategory === 'all' || item.category === activeCategory);
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch = query === '' ||
        item.title.toLowerCase().includes(query) ||
        item.desc.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });

    coverflowIndex = 0;
    renderGallery();
  }

  function resetFilters() {
    activeCategory = 'all';
    searchQuery = '';
    searchInput.value = '';
    searchBox.classList.remove('has-value');

    catBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === 'all');
    });

    applyFilters();
  }

  catBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      catBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      applyFilters();
    });
  });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    searchBox.classList.toggle('has-value', searchQuery.trim().length > 0);
    applyFilters();
  });

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    searchBox.classList.remove('has-value');
    searchInput.focus();
    applyFilters();
  });

  // Visual CSS Tone Filters
  effectSelect.addEventListener('change', (e) => {
    const tone = e.target.value;
    galleryContainer.classList.remove('filter-vibrant', 'filter-dramatic', 'filter-warm', 'filter-cool', 'filter-monochrome');
    lightboxImageWrap.classList.remove('filter-vibrant', 'filter-dramatic', 'filter-warm', 'filter-cool', 'filter-monochrome');

    if (tone !== 'none') {
      const cls = `filter-${tone}`;
      galleryContainer.classList.add(cls);
      lightboxImageWrap.classList.add(cls);
    }
  });

  // ------------------------------------------------------------------------
  // Lightbox Modal
  // ------------------------------------------------------------------------
  function openLightbox(index) {
    if (!filteredImages[index]) return;
    lightboxIndex = index;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';

    updateLightboxContent();
    buildLightboxThumbs();
    lightbox.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }

  function showNextImage() {
    if (filteredImages.length <= 1) return;
    lightboxIndex = (lightboxIndex + 1) % filteredImages.length;
    updateLightboxContent();
  }

  function showPrevImage() {
    if (filteredImages.length <= 1) return;
    lightboxIndex = (lightboxIndex - 1 + filteredImages.length) % filteredImages.length;
    updateLightboxContent();
  }

  function updateLightboxContent() {
    const item = filteredImages[lightboxIndex];
    if (!item) return;

    lightboxImg.classList.add('switching');
    lightboxImageWrap.classList.add('loading');

    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.desc;
    lightboxCategory.textContent = item.category;
    lightboxLocation.textContent = `📍 ${item.location}`;
    lightboxCounter.textContent = `${lightboxIndex + 1} / ${filteredImages.length}`;

    const temp = new Image();
    temp.src = item.full;
    temp.onload = () => {
      lightboxImg.src = item.full;
      lightboxImg.alt = item.alt;
      lightboxImageWrap.classList.remove('loading');
      lightboxImg.classList.remove('switching');
    };
    temp.onerror = () => {
      lightboxImg.src = item.thumb;
      lightboxImg.alt = item.alt;
      lightboxImageWrap.classList.remove('loading');
      lightboxImg.classList.remove('switching');
    };

    updateActiveThumb();
  }

  function buildLightboxThumbs() {
    lightboxThumbs.innerHTML = '';
    filteredImages.forEach((img, idx) => {
      const thumbBtn = document.createElement('div');
      thumbBtn.className = `thumb-item ${idx === lightboxIndex ? 'active' : ''}`;
      thumbBtn.dataset.index = idx;
      thumbBtn.title = img.title;
      thumbBtn.innerHTML = `<img src="${img.thumb}" alt="${img.title}" loading="lazy"/>`;

      thumbBtn.addEventListener('click', () => {
        if (lightboxIndex !== idx) {
          lightboxIndex = idx;
          updateLightboxContent();
        }
      });
      lightboxThumbs.appendChild(thumbBtn);
    });
  }

  function updateActiveThumb() {
    const thumbs = lightboxThumbs.querySelectorAll('.thumb-item');
    thumbs.forEach((thumb, idx) => {
      const isActive = idx === lightboxIndex;
      thumb.classList.toggle('active', isActive);
      if (isActive) {
        thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    });
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      lightbox.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxBackdrop.addEventListener('click', closeLightbox);
  lightboxNext.addEventListener('click', showNextImage);
  lightboxPrev.addEventListener('click', showPrevImage);
  lightboxFullscreen.addEventListener('click', toggleFullscreen);

  // Global Keyboard Navigation
  document.addEventListener('keydown', (e) => {
    // If lightbox is open
    if (lightbox.classList.contains('active')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNextImage();
      if (e.key === 'ArrowLeft') showPrevImage();
      if (e.key === 'f' || e.key === 'F') toggleFullscreen();
      return;
    }

    // Coverflow keyboard arrow keys when coverflow is active
    if (currentLayout === 'coverflow') {
      if (e.key === 'ArrowRight') coverflowNext();
      if (e.key === 'ArrowLeft') coverflowPrev();
    }
  });

  // Mobile Touch Swipe Support for Lightbox
  let touchStartX = 0;
  let touchEndX = 0;

  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchEndX - touchStartX;
    if (Math.abs(diff) > 50) {
      if (diff < 0) showNextImage();
      else showPrevImage();
    }
  }, { passive: true });

  // ------------------------------------------------------------------------
  // Initialize
  // ------------------------------------------------------------------------
  updateCategoryCounts();
  setLayout('bento');
});
