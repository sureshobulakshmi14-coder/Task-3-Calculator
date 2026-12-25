// ============================================================
// IMAGE DATA – High-quality public URLs with categories & captions
// ============================================================
const galleryData = [
  {
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    category: 'nature',
    alt: 'Majestic mountain peak reflecting in a calm lake',
    caption: 'Majestic mountain peak reflecting in a calm lake'
  },
  {
    src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80',
    category: 'nature',
    alt: 'Sunlight streaming through a lush green forest',
    caption: 'Sunlight streaming through a lush green forest'
  },
  {
    src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    category: 'travel',
    alt: 'Tropical beach with crystal clear turquoise water',
    caption: 'Tropical beach with crystal clear turquoise water'
  },
  {
    src: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80',
    category: 'travel',
    alt: 'Winding road through scenic countryside',
    caption: 'Winding road through scenic countryside'
  },
  {
    src: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800&q=80',
    category: 'animals',
    alt: 'Close-up portrait of a lion in golden light',
    caption: 'Close-up portrait of a lion in golden light'
  },
  {
    src: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=800&q=80',
    category: 'animals',
    alt: 'Fox resting peacefully in the wild',
    caption: 'Fox resting peacefully in the wild'
  },
  {
    src: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80',
    category: 'architecture',
    alt: 'Modern glass building facade with geometric patterns',
    caption: 'Modern glass building facade with geometric patterns'
  },
  {
    src: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800&q=80',
    category: 'architecture',
    alt: 'Historic European cathedral with intricate details',
    caption: 'Historic European cathedral with intricate details'
  },
  {
    src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80',
    category: 'nature',
    alt: 'Misty mountain landscape at sunrise',
    caption: 'Misty mountain landscape at sunrise'
  },
  {
    src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80',
    category: 'travel',
    alt: 'Scenic mountain lake surrounded by pine trees',
    caption: 'Scenic mountain lake surrounded by pine trees'
  },
  {
    src: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80',
    category: 'animals',
    alt: 'Curious panda bear sitting in bamboo forest',
    caption: 'Curious panda bear sitting in bamboo forest'
  },
  {
    src: 'https://images.unsplash.com/photo-1496307653780-42ee777d4833?w=800&q=80',
    category: 'architecture',
    alt: 'Stunning modern skyscraper at dusk',
    caption: 'Stunning modern skyscraper at dusk'
  }
];

// ============================================================
// DOM REFERENCES
// ============================================================
const galleryGrid = document.getElementById('galleryGrid');
const filterButtons = document.getElementById('filterButtons');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

// State
let currentFilter = 'all';
let filteredImages = [];
let currentIndex = 0;

// ============================================================
// RENDER GALLERY (with broken-image handling)
// ============================================================
function renderGallery(category) {
  // Filter data
  filteredImages = category === 'all'
    ? galleryData
    : galleryData.filter(img => img.category === category);

  // Clear grid
  galleryGrid.innerHTML = '';

  // Create cards
  filteredImages.forEach((imgData, index) => {
    const card = document.createElement('div');
    card.className = 'gallery-item';
    // Stagger animation delay for a nicer entrance
    card.style.animationDelay = `${index * 0.06}s`;

    const img = document.createElement('img');
    img.src = imgData.src;
    img.alt = imgData.alt;
    img.loading = 'lazy';

    // Handle broken images gracefully
    img.addEventListener('error', function handleBrokenImage() {
      // Prevent infinite loop if fallback also fails
      if (card.classList.contains('broken')) return;
      card.classList.add('broken');
      card.innerHTML = ''; // Remove broken img
      // Remove click cursor and pointer events on card
      card.style.cursor = 'default';
      card.onclick = null;
    });

    // Overlay caption
    const overlay = document.createElement('div');
    overlay.className = 'caption-overlay';
    const captionText = document.createElement('span');
    captionText.className = 'caption-text';
    captionText.textContent = imgData.caption;
    overlay.appendChild(captionText);

    // Click opens lightbox (only if image isn't broken)
    card.addEventListener('click', () => {
      if (card.classList.contains('broken')) return;
      openLightbox(index);
    });

    card.appendChild(img);
    card.appendChild(overlay);
    galleryGrid.appendChild(card);
  });
}

// ============================================================
// FILTER BUTTONS
// ============================================================
filterButtons.addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;

  // Update active state
  filterButtons.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Get category and re-render
  currentFilter = btn.dataset.category;
  renderGallery(currentFilter);
});

// ============================================================
// LIGHTBOX FUNCTIONS
// ============================================================
function openLightbox(index) {
  currentIndex = index;
  updateLightboxContent();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden'; // Prevent background scroll
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function updateLightboxContent() {
  const imgData = filteredImages[currentIndex];
  if (!imgData) return;

  lightboxImage.src = imgData.src;
  lightboxImage.alt = imgData.alt;
  lightboxCaption.textContent = imgData.caption;

  // If lightbox image itself fails to load, show a fallback
  lightboxImage.onerror = () => {
    lightboxImage.src = 'data:image/svg+xml,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">' +
      '<rect fill="#222" width="400" height="300"/>' +
      '<text fill="#888" font-family="sans-serif" font-size="16" text-anchor="middle" x="200" y="150">Image unavailable</text>' +
      '</svg>'
    );
    lightboxImage.alt = 'Image unavailable';
  };
}

// ============================================================
// LIGHTBOX NAVIGATION
// ============================================================
function showPrev() {
  if (filteredImages.length === 0) return;
  currentIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
  updateLightboxContent();
}

function showNext() {
  if (filteredImages.length === 0) return;
  currentIndex = (currentIndex + 1) % filteredImages.length;
  updateLightboxContent();
}

// ============================================================
// LIGHTBOX EVENT LISTENERS
// ============================================================
lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', (e) => {
  e.stopPropagation();
  showPrev();
});
lightboxNext.addEventListener('click', (e) => {
  e.stopPropagation();
  showNext();
});

// Close when clicking on the backdrop (outside content)
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

// ============================================================
// KEYBOARD NAVIGATION
// ============================================================
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;

  switch (e.key) {
    case 'Escape':
      closeLightbox();
      break;
    case 'ArrowLeft':
      e.preventDefault();
      showPrev();
      break;
    case 'ArrowRight':
      e.preventDefault();
      showNext();
      break;
    default:
      break;
  }
});

// ============================================================
// INITIAL RENDER
// ============================================================
renderGallery('all');