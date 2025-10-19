// Projects data - simulating 50+ projects with multiple images
const projectsData = [
    // Residential Projects
    { 
        id: 1, 
        title: "Villa Moderna", 
        year: "2024", 
        location: "Berlin", 
        type: "residential", 
        category: "Residential", 
        area: "450 m²", 
        status: "Completed", 
        description: "Modern residential villa with sustainable design principles.",
        brief: "This minimalist villa showcases the perfect integration of form and function, featuring clean geometric lines and extensive use of natural materials. The design emphasizes natural light and seamless indoor-outdoor living.",
        images: [
            { url: "villa-exterior-1.jpg", caption: "Main facade with geometric design" },
            { url: "villa-interior-1.jpg", caption: "Open living space with natural materials" },
            { url: "villa-exterior-2.jpg", caption: "Landscape integration" },
            { url: "villa-interior-2.jpg", caption: "Master bedroom with panoramic views" },
            { url: "villa-interior-3.jpg", caption: "Kitchen and dining area" }
        ],
        architects: ["Dr. Maria Weber", "Thomas Klein"],
        client: "Private Client",
        timeline: "18 months"
    },
    { 
        id: 2, 
        title: "Apartment Complex Nord", 
        year: "2024", 
        location: "Hamburg", 
        type: "residential", 
        category: "Residential", 
        area: "3,200 m²", 
        status: "Completed", 
        description: "Multi-family residential complex in the heart of Hamburg.",
        brief: "A contemporary residential development featuring 24 units with shared amenities and green spaces. The building features a striking facade with large windows and sustainable materials.",
        images: [
            { url: "apartment-exterior-1.jpg", caption: "Building facade and entrance" },
            { url: "apartment-interior-1.jpg", caption: "Shared lobby and common area" },
            { url: "apartment-interior-2.jpg", caption: "Typical apartment layout" },
            { url: "apartment-exterior-2.jpg", caption: "Rooftop terrace view" }
        ],
        architects: ["Thomas Klein"],
        client: "Nord Development GmbH",
        timeline: "24 months"
    },
    { id: 3, title: "Townhouse Development", year: "2023", location: "Munich", type: "residential", category: "Residential", area: "2,100 m²", status: "Completed", description: "Sustainable townhouse development with shared green spaces." },
    { id: 4, title: "Luxury Penthouse", year: "2023", location: "Frankfurt", type: "residential", category: "Residential", area: "280 m²", status: "Completed", description: "High-end penthouse with panoramic city views." },
    { id: 5, title: "Suburban House", year: "2023", location: "Stuttgart", type: "residential", category: "Residential", area: "320 m²", status: "Completed", description: "Family home with emphasis on natural light and outdoor connections." },
    
    // Commercial Projects
    { 
        id: 6, 
        title: "Office Tower Central", 
        year: "2024", 
        location: "Berlin", 
        type: "commercial", 
        category: "Commercial", 
        area: "8,500 m²", 
        status: "Completed", 
        description: "Modern office tower with flexible workspaces and green technologies.",
        brief: "A 25-story office tower featuring flexible workspace configurations, sustainable materials, and panoramic city views. The building integrates green technologies and provides an inspiring work environment.",
        images: [
            { url: "office-exterior-1.jpg", caption: "Main tower facade with glass curtain wall" },
            { url: "office-interior-1.jpg", caption: "Flexible open workspace area" },
            { url: "office-exterior-2.jpg", caption: "Building entrance and plaza" },
            { url: "office-interior-2.jpg", caption: "Executive floor with city views" },
            { url: "office-interior-3.jpg", caption: "Common areas and meeting rooms" }
        ],
        architects: ["Thomas Klein", "Anna Müller"],
        client: "Central Development AG",
        timeline: "30 months"
    },
    { id: 7, title: "Tech Campus", year: "2023", location: "Munich", type: "commercial", category: "Commercial", area: "12,000 m²", status: "Completed", description: "Innovation campus for technology companies with collaborative spaces." },
    { id: 8, title: "Shopping Center Suite", year: "2022", location: "Cologne", type: "commercial", category: "Commercial", area: "15,000 m²", status: "Completed", description: "Contemporary shopping center with integrated public spaces." },
    { id: 9, title: "Corporate Headquarters", year: "2022", location: "Düsseldorf", type: "commercial", category: "Commercial", area: "6,800 m²", status: "Completed", description: "Sustainable corporate headquarters with BREEAM certification." },
    { id: 10, title: "Hotel & Conference Center", year: "2021", location: "Hamburg", type: "commercial", category: "Commercial", area: "9,200 m²", status: "Completed", description: "Boutique hotel with integrated conference facilities." },
    
    // Educational Projects
    { id: 11, title: "Grundschule am Park", year: "2024", location: "Berlin", type: "educational", category: "Educational", area: "2,400 m²", status: "Completed", description: "Primary school with modern learning environments and sustainable design." },
    { id: 12, title: "Gymnasium Mitte", year: "2023", location: "Hamburg", type: "educational", category: "Educational", area: "4,800 m²", status: "Completed", description: "High school renovation with flexible classroom configurations." },
    { id: 13, title: "Kindergarten & KITA", year: "2022", location: "Munich", type: "educational", category: "Educational", area: "1,200 m²", status: "Completed", description: "Early childhood education center with outdoor learning spaces." },
    { id: 14, title: "Berufsschule Nord", year: "2021", location: "Cologne", type: "educational", category: "Educational", area: "6,200 m²", status: "Completed", description: "Vocational training center with specialized workshop spaces." },
    { id: 15, title: "University Research Lab", year: "2020", location: "Frankfurt", type: "educational", category: "Educational", area: "3,500 m²", status: "Completed", description: "Advanced research laboratory building for university campus." },
    
    // Cultural Projects
    { id: 16, title: "Museum of Contemporary Art", year: "2024", location: "Berlin", type: "cultural", category: "Cultural", area: "5,600 m²", status: "Completed", description: "Contemporary art museum with dynamic exhibition spaces." },
    { id: 17, title: "Concert Hall", year: "2023", location: "Vienna", type: "cultural", category: "Cultural", area: "7,200 m²", status: "Completed", description: "Acoustic concert hall with exceptional sound quality design." },
    { id: 18, title: "Public Library", year: "2022", location: "Zurich", type: "cultural", category: "Cultural", area: "4,100 m²", status: "Completed", description: "Modern public library with digital learning centers." },
    { id: 19, title: "Community Center", year: "2021", location: "Prague", type: "cultural", category: "Cultural", area: "2,800 m²", status: "Completed", description: "Multi-purpose community center for cultural activities." },
    { id: 20, title: "Theater Complex", year: "2020", location: "Budapest", type: "cultural", category: "Cultural", area: "8,900 m²", status: "Completed", description: "Contemporary theater with multiple performance spaces." },
    
    // Public Projects
    { id: 21, title: "City Hall Extension", year: "2024", location: "Berlin", type: "public", category: "Public", area: "3,400 m²", status: "Completed", description: "Modern extension to historic city hall with transparent design." },
    { id: 22, title: "Fire Station", year: "2023", location: "Munich", type: "public", category: "Public", area: "1,800 m²", status: "Completed", description: "Functional fire station with efficient emergency response design." },
    { id: 23, title: "Police Headquarters", year: "2022", location: "Hamburg", type: "public", category: "Public", area: "5,200 m²", status: "Completed", description: "Secure police facility with modern operational requirements." },
    { id: 24, title: "Health Clinic", year: "2021", location: "Cologne", type: "public", category: "Public", area: "2,600 m²", status: "Completed", description: "Community health clinic with patient-centered design." },
    { id: 25, title: "Post Office Complex", year: "2020", location: "Frankfurt", type: "public", category: "Public", area: "1,900 m²", status: "Completed", description: "Contemporary postal facility with integrated retail spaces." },

    // Additional projects to reach 50+
    { id: 26, title: "Residential Tower", year: "2024", location: "Stuttgart", type: "residential", category: "Residential", area: "6,800 m²", status: "In Progress", description: "High-rise residential tower with panoramic views." },
    { id: 27, title: "Office Park", year: "2023", location: "Düsseldorf", type: "commercial", category: "Commercial", area: "18,000 m²", status: "Completed", description: "Multi-building office park with shared amenities." },
    { id: 28, title: "Elementary School", year: "2023", location: "Leipzig", type: "educational", category: "Educational", area: "3,100 m²", status: "Completed", description: "New elementary school with innovative learning spaces." },
    { id: 29, title: "Art Gallery", year: "2022", location: "Dresden", type: "cultural", category: "Cultural", area: "2,200 m²", status: "Completed", description: "Contemporary art gallery with flexible exhibition areas." },
    { id: 30, title: "Civic Center", year: "2022", location: "Bremen", type: "public", category: "Public", area: "4,500 m²", status: "Completed", description: "Multi-purpose civic center for public meetings and events." },
    { id: 31, title: "Student Housing", year: "2024", location: "Heidelberg", type: "residential", category: "Residential", area: "7,200 m²", status: "Completed", description: "Modern student accommodation with shared facilities." },
    { id: 32, title: "Industrial Complex", year: "2023", location: "Essen", type: "commercial", category: "Commercial", area: "22,000 m²", status: "Completed", description: "Sustainable industrial facility with green technologies." },
    { id: 33, title: "Music School", year: "2023", location: "Nuremberg", type: "educational", category: "Educational", area: "2,800 m²", status: "Completed", description: "Specialized music education facility with acoustic design." },
    { id: 34, title: "Cultural Museum", year: "2022", location: "Augsburg", type: "cultural", category: "Cultural", area: "4,300 m²", status: "Completed", description: "Regional cultural museum with interactive exhibits." },
    { id: 35, title: "Administrative Building", year: "2022", location: "Karlsruhe", type: "public", category: "Public", area: "3,700 m²", status: "Completed", description: "Government administrative building with public access." },
    { id: 36, title: "Luxury Condos", year: "2024", location: "Wiesbaden", type: "residential", category: "Residential", area: "4,600 m²", status: "Completed", description: "High-end condominium complex with premium amenities." },
    { id: 37, title: "Business Center", year: "2023", location: "Mannheim", type: "commercial", category: "Commercial", area: "11,500 m²", status: "Completed", description: "Multi-tenant business center with modern facilities." },
    { id: 38, title: "Vocational College", year: "2023", location: "Freiburg", type: "educational", category: "Educational", area: "5,900 m²", status: "Completed", description: "Specialized vocational training facility with workshops." },
    { id: 39, title: "Performing Arts Center", year: "2022", location: "Tübingen", type: "cultural", category: "Cultural", area: "6,400 m²", status: "Completed", description: "Multi-purpose performing arts venue with multiple stages." },
    { id: 40, title: "Courthouse", year: "2022", location: "Ulm", type: "public", category: "Public", area: "8,100 m²", status: "Completed", description: "Modern courthouse with secure public access design." },
    { id: 41, title: "Senior Living", year: "2024", location: "Bonn", type: "residential", category: "Residential", area: "5,300 m²", status: "Completed", description: "Accessible senior living facility with care services." },
    { id: 42, title: "Retail Complex", year: "2023", location: "Göttingen", type: "commercial", category: "Commercial", area: "13,800 m²", status: "Completed", description: "Mixed-use retail and entertainment complex." },
    { id: 43, title: "STEM Academy", year: "2023", location: "Marburg", type: "educational", category: "Educational", area: "4,200 m²", status: "Completed", description: "Science and technology education facility with labs." },
    { id: 44, title: "Historical Archive", year: "2022", location: "Kassel", type: "cultural", category: "Cultural", area: "3,600 m²", status: "Completed", description: "Climate-controlled historical document preservation facility." },
    { id: 45, title: "Transportation Hub", year: "2022", location: "Aachen", type: "public", category: "Public", area: "9,700 m²", status: "Completed", description: "Intermodal transportation center with public facilities." },
    { id: 46, title: "Eco Village", year: "2024", location: "Regensburg", type: "residential", category: "Residential", area: "8,900 m²", status: "In Progress", description: "Sustainable residential community with shared resources." },
    { id: 47, title: "Technology Incubator", year: "2023", location: "Würzburg", type: "commercial", category: "Commercial", area: "7,400 m²", status: "Completed", description: "Startup incubator with flexible office and lab spaces." },
    { id: 48, title: "International School", year: "2023", location: "Braunschweig", type: "educational", category: "Educational", area: "12,600 m²", status: "Completed", description: "International school campus with diverse learning environments." },
    { id: 49, title: "Contemporary Theater", year: "2022", location: "Magdeburg", type: "cultural", category: "Cultural", area: "5,800 m²", status: "Completed", description: "Modern theater with adaptable performance spaces." },
    { id: 50, title: "Emergency Services", year: "2022", location: "Kiel", type: "public", category: "Public", area: "2,300 m²", status: "Completed", description: "Comprehensive emergency services facility with dispatch center." }
];

let currentFilter = 'all';
let visibleProjects = 12;
let filteredProjects = projectsData;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Check for URL hash filter
    const hash = window.location.hash;
    if (hash.includes('filter=')) {
        const filterType = hash.split('filter=')[1];
        currentFilter = filterType;
        filterProjects();
    }
    
    renderProjects();
    setupEventListeners();
});

function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    grid.innerHTML = '';

    const projectsToShow = filteredProjects.slice(0, visibleProjects);
    
    projectsToShow.forEach(project => {
        const projectElement = createProjectElement(project);
        grid.appendChild(projectElement);
    });

    // Update load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (visibleProjects >= filteredProjects.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
}

function createProjectElement(project) {
    const projectDiv = document.createElement('div');
    projectDiv.className = 'work-item';
    projectDiv.setAttribute('data-type', project.type);
    
    projectDiv.innerHTML = `
        <div class="work-image">
            <div class="placeholder-image"></div>
        </div>
        <div class="work-info">
            <h3>${project.title}</h3>
            <p>${project.year} • ${project.location}</p>
            <p class="project-meta">${project.category} • ${project.area}</p>
        </div>
    `;

    projectDiv.addEventListener('click', () => openModal(project));
    return projectDiv;
}

function setupEventListeners() {
    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update filter and render
            currentFilter = btn.getAttribute('data-filter');
            filterProjects();
        });
    });

    // Load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    loadMoreBtn.addEventListener('click', () => {
        visibleProjects += 12;
        renderProjects();
    });

    // Modal close
    const modal = document.getElementById('projectModal');
    const closeBtn = document.querySelector('.close-btn');
    
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

function filterProjects() {
    if (currentFilter === 'all') {
        filteredProjects = projectsData;
    } else {
        filteredProjects = projectsData.filter(project => project.type === currentFilter);
    }
    visibleProjects = 12;
    
    // Update active filter button
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-filter') === currentFilter);
    });
    
    renderProjects();
}

function openModal(project) {
    const modal = document.getElementById('projectModal');
    
    // Populate basic info
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalYear').textContent = project.year;
    document.getElementById('modalLocation').textContent = project.location;
    document.getElementById('modalDescription').textContent = project.description;
    document.getElementById('modalType').textContent = project.category;
    document.getElementById('modalArea').textContent = project.area;
    document.getElementById('modalStatus').textContent = project.status;
    
    // Add brief if available
    const briefElement = document.getElementById('modalBrief');
    if (briefElement) {
        briefElement.textContent = project.brief || project.description;
    }
    
    // Populate image gallery
    const imageContainer = document.querySelector('.modal-image');
    if (project.images && project.images.length > 0) {
        imageContainer.innerHTML = createImageGallery(project.images);
    } else {
        // Fallback for projects without image data
        imageContainer.innerHTML = createFallbackImage(project);
    }
    
    // Add additional details if available
    updateModalDetails(project);
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Initialize gallery interactions
    initializeImageGallery();
}

function createImageGallery(images) {
    let galleryHTML = `
        <div class="image-gallery">
            <div class="gallery-main">
                <div class="main-image-container">
                    <div class="main-image" style="background-image: linear-gradient(135deg, ${getRandomGradient()})">
                        <div class="image-overlay">
                            <div class="image-counter">
                                <span class="current-image">1</span> / ${images.length}
                            </div>
                            <div class="image-caption">${images[0].caption}</div>
                        </div>
                    </div>
                    <button class="gallery-nav prev-btn" onclick="changeImage(-1)">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="15,18 9,12 15,6"></polyline>
                        </svg>
                    </button>
                    <button class="gallery-nav next-btn" onclick="changeImage(1)">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="9,18 15,12 9,6"></polyline>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="gallery-thumbnails">
    `;
    
    images.forEach((image, index) => {
        galleryHTML += `
            <div class="thumbnail ${index === 0 ? 'active' : ''}" onclick="selectImage(${index})" data-index="${index}">
                <div class="thumbnail-image" style="background-image: linear-gradient(135deg, ${getRandomGradient()})"></div>
                <div class="thumbnail-caption">${image.caption}</div>
            </div>
        `;
    });
    
    galleryHTML += `
            </div>
        </div>
    `;
    
    return galleryHTML;
}

function createFallbackImage(project) {
    return `
        <div class="single-image">
            <div class="project-image-placeholder" style="background-image: linear-gradient(135deg, ${getRandomGradient()})">
                <div class="placeholder-content">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                        <circle cx="8.5" cy="8.5" r="1.5"/>
                        <polyline points="21,15 16,10 5,21"/>
                    </svg>
                    <p>Project Image</p>
                </div>
            </div>
        </div>
    `;
}

function getRandomGradient() {
    const gradients = [
        "#667eea 0%, #764ba2 100%",
        "#f093fb 0%, #f5576c 100%",
        "#4facfe 0%, #00f2fe 100%",
        "#43e97b 0%, #38f9d7 100%",
        "#fa709a 0%, #fee140 100%",
        "#a8edea 0%, #fed6e3 100%",
        "#ffecd2 0%, #fcb69f 100%",
        "#ff9a9e 0%, #fecfef 100%"
    ];
    return gradients[Math.floor(Math.random() * gradients.length)];
}

function updateModalDetails(project) {
    // Update additional details if available
    const detailsContainer = document.querySelector('.modal-details');
    if (detailsContainer && project.architects) {
        const extraDetails = document.createElement('div');
        extraDetails.className = 'extra-details';
        
        if (project.architects) {
            extraDetails.innerHTML += `
                <div class="detail-item">
                    <span class="detail-label">Architects:</span>
                    <span class="detail-value">${project.architects.join(', ')}</span>
                </div>
            `;
        }
        
        if (project.client) {
            extraDetails.innerHTML += `
                <div class="detail-item">
                    <span class="detail-label">Client:</span>
                    <span class="detail-value">${project.client}</span>
                </div>
            `;
        }
        
        if (project.timeline) {
            extraDetails.innerHTML += `
                <div class="detail-item">
                    <span class="detail-label">Timeline:</span>
                    <span class="detail-value">${project.timeline}</span>
                </div>
            `;
        }
        
        detailsContainer.appendChild(extraDetails);
    }
}

// Global variables for image gallery
let currentImageIndex = 0;
let currentImages = [];

function initializeImageGallery() {
    const thumbnails = document.querySelectorAll('.thumbnail');
    currentImages = [];
    thumbnails.forEach((thumb, index) => {
        currentImages.push({
            caption: thumb.querySelector('.thumbnail-caption').textContent,
            index: index
        });
    });
    currentImageIndex = 0;
}

function changeImage(direction) {
    if (currentImages.length === 0) return;
    
    currentImageIndex += direction;
    
    if (currentImageIndex < 0) {
        currentImageIndex = currentImages.length - 1;
    } else if (currentImageIndex >= currentImages.length) {
        currentImageIndex = 0;
    }
    
    updateMainImage();
    updateThumbnails();
}

function selectImage(index) {
    currentImageIndex = index;
    updateMainImage();
    updateThumbnails();
}

function updateMainImage() {
    const mainImage = document.querySelector('.main-image');
    const imageCounter = document.querySelector('.current-image');
    const imageCaption = document.querySelector('.image-caption');
    
    if (mainImage && currentImages.length > 0) {
        const currentImage = currentImages[currentImageIndex];
        imageCounter.textContent = currentImageIndex + 1;
        imageCaption.textContent = currentImage.caption;
        
        // Update gradient for visual variety
        mainImage.style.backgroundImage = `linear-gradient(135deg, ${getRandomGradient()})`;
    }
}

function updateThumbnails() {
    const thumbnails = document.querySelectorAll('.thumbnail');
    thumbnails.forEach((thumb, index) => {
        thumb.classList.toggle('active', index === currentImageIndex);
    });
}

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    const modal = document.getElementById('projectModal');
    if (modal && modal.style.display === 'block') {
        if (e.key === 'ArrowLeft') {
            changeImage(-1);
        } else if (e.key === 'ArrowRight') {
            changeImage(1);
        } else if (e.key === 'Escape') {
            closeModal();
        }
    }
});

function closeModal() {
    const modal = document.getElementById('projectModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Clean up modal content to prevent memory leaks
    const modalDetails = document.querySelector('.modal-details');
    if (modalDetails) {
        const extraDetails = modalDetails.querySelector('.extra-details');
        if (extraDetails) {
            extraDetails.remove();
        }
    }
}

