import { api } from '../../core/api.js';

export async function initGallery() {
    const galleryGrid = document.querySelector('.gallery__grid');

    if (!galleryGrid) return;

    try {
        const response = await api.getRestaurants();

        const restaurants = Array.isArray(response)
            ? response
            : response.restaurants || [];

        galleryGrid.innerHTML = '';

        // Only restaurants that have a gallery photo, in photo order (image_2 ... image_5)
const featured = restaurants
    .filter((restaurant) => restaurant.galleryImage)
    .sort((a, b) => a.galleryImage.localeCompare(b.galleryImage))
    .slice(0, 4);

featured.forEach((restaurant) => {
            const card = document.createElement('div');
            card.className = 'gallery__item';

            // Restaurant image
            const image = document.createElement('img');
            image.src = restaurant.galleryImage;
            image.alt = restaurant.name || 'Restaurant';
            image.loading = 'lazy';

            // Restaurant name
            const name = document.createElement('h3');
            name.className = 'gallery__name';
            name.textContent = restaurant.name;

            // Restaurant cuisine
            const cuisine = document.createElement('p');
            cuisine.className = 'visually-hidden';
            cuisine.textContent = restaurant.cuisine;

            card.appendChild(image);
            card.appendChild(name);
            card.appendChild(cuisine);

            galleryGrid.appendChild(card);
        });

    } catch (error) {
        console.error('Failed to load gallery:', error);
        galleryGrid.innerHTML = '';
    }
}
