import { api } from '../../core/api.js';

export async function initGallery() {
    const galleryGrid = document.querySelector('.gallery__grid');

    if (!galleryGrid) return;

    try {
        const restaurants = await api.getRestaurants();

        galleryGrid.innerHTML = '';

        restaurants.slice(0, 4).forEach((restaurant) => {
            const card = document.createElement('div');
            card.className = 'gallery__item';

            const image = document.createElement('img');
            image.src = restaurant.image;
            image.alt = restaurant.name;
            image.style.width = '100%';
            image.style.height = '100%';
            image.style.objectFit = 'cover';

            const name = document.createElement('h3');
            name.textContent = restaurant.name;

            const cuisine = document.createElement('p');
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
