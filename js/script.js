document.addEventListener('DOMContentLoaded', () => {
    const galleryGrid = document.getElementById('gallery-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // Function to render the cards
    const renderGallery = (filterCategory) => {
        // Clear current grid
        galleryGrid.innerHTML = '';

        // Filter data
        const filteredSites = filterCategory === 'All'
            ? sitesData
            : sitesData.filter(site => site.category === filterCategory);

        // Render data
        filteredSites.forEach(site => {
            const card = document.createElement('a');
            card.href = site.url;
            card.className = 'card';

            // Add slight aniamtion delay based on index for staggered effect
            card.style.animation = 'fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards';

            card.innerHTML = `
                <div class="card-image-wrapper">
                    <img src="${site.image}" alt="${site.title}" class="card-image" loading="lazy">
                </div>
                <div class="card-content">
                    <h3 class="card-title">${site.title}</h3>
                    <div class="card-meta">
                        <div class="card-author">${site.author}</div>
                        <div class="card-category">${site.category}</div>
                    </div>
                </div>
            `;

            galleryGrid.appendChild(card);
        });
    };

    // Initial render
    renderGallery('All');

    // Filter button functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            btn.classList.add('active');

            // Get filter term and re-render
            const targetFilter = btn.getAttribute('data-filter');
            renderGallery(targetFilter);
        });
    });
});
