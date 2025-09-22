// Конфигурация
const config = {
    reviewsPerPage: 4,
    currentPage: 1,
    currentFilter: 'all',
    currentSort: 'newest'
};

// Инициализация страницы
document.addEventListener('DOMContentLoaded', function() {
    initReviewForm();
    displayReviews();
    setupFilters();
    setupPagination();
});

// Инициализация формы отзыва
function initReviewForm() {
    // Обработка звезд рейтинга
    const stars = document.querySelectorAll('.rating-input .stars i');
    stars.forEach(star => {
        star.addEventListener('click', function() {
            const value = parseInt(this.getAttribute('data-value'));
            setRating(value);
        });
        
        star.addEventListener('mouseover', function() {
            const value = parseInt(this.getAttribute('data-value'));
            highlightStars(value);
        });
        
        star.addEventListener('mouseout', function() {
            const currentRating = parseInt(document.getElementById('rating').value) || 0;
            highlightStars(currentRating);
        });
    });
    
    // Обработка отправки формы
    document.getElementById('addReviewForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addNewReview();
    });
}

// Установка рейтинга
function setRating(value) {
    document.getElementById('rating').value = value;
    highlightStars(value);
}

// Подсветка звезд
function highlightStars(value) {
    const stars = document.querySelectorAll('.rating-input .stars i');
    stars.forEach(star => {
        const starValue = parseInt(star.getAttribute('data-value'));
        if (starValue <= value) {
            star.classList.add('active');
            star.classList.add('bi-star-fill');
            star.classList.remove('bi-star');
        } else {
            star.classList.remove('active');
            star.classList.remove('bi-star-fill');
            star.classList.add('bi-star');
        }
    });
}

// Добавление нового отзыва
function addNewReview() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const serviceType = document.getElementById('serviceType').value;
    const rating = parseInt(document.getElementById('rating').value);
    const text = document.getElementById('reviewText').value;
    
    if (!name || !email || !rating || !text) {
        alert('Пожалуйста, заполните все обязательные поля');
        return;
    }
    
    // Создание нового отзыва
    const newReview = {
        id: Date.now(),
        author: name,
        avatar: `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/${Math.floor(Math.random() * 99)}.jpg`,
        date: new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }),
        rating: rating,
        service: getServiceName(serviceType),
        text: text
    };
    
    // Добавление в HTML
    addReviewToHTML(newReview);
    
    // Сброс формы
    document.getElementById('addReviewForm').reset();
    setRating(0);
    
    // Обновление отображения отзывов
    config.currentPage = 1;
    displayReviews();
    setupPagination();
    
    // Показать сообщение об успехе
    alert('Спасибо за ваш отзыв! Он появится после модерации.');
}

// Добавление отзыва в HTML
function addReviewToHTML(review) {
    const reviewsContainer = document.getElementById('reviewsContainer');
    const reviewElement = createReviewElement(review);
    reviewsContainer.insertBefore(reviewElement, reviewsContainer.firstChild);
}

// Получение названия услуги по ключу
function getServiceName(key) {
    const services = {
        'electrical': 'Электромонтажные работы',
        'plumbing': 'Сантехнические работы',
        'finishing': 'Отделочные работы',
        'complex': 'Комплексный ремонт'
    };
    
    return services[key] || 'Ремонтные работы';
}

// Настройка фильтров
function setupFilters() {
    // Фильтрация по рейтингу
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            config.currentFilter = this.getAttribute('data-filter');
            config.currentPage = 1;
            displayReviews();
            setupPagination();
        });
    });
    
    // Сортировка
    document.getElementById('sortSelect').addEventListener('change', function() {
        config.currentSort = this.value;
        config.currentPage = 1;
        displayReviews();
        setupPagination();
    });
}

// Отображение отзывов
function displayReviews() {
    const allReviews = document.querySelectorAll('.review-item');
    
    // Скрыть все отзывы
    allReviews.forEach(review => {
        review.style.display = 'none';
    });
    
    // Фильтрация и сортировка отзывов
    let filteredReviews = filterReviews(allReviews);
    filteredReviews = sortReviews(filteredReviews);
    
    // Пагинация
    const startIndex = (config.currentPage - 1) * config.reviewsPerPage;
    const endIndex = startIndex + config.reviewsPerPage;
    const paginatedReviews = filteredReviews.slice(startIndex, endIndex);
    
    if (paginatedReviews.length === 0) {
        document.getElementById('reviewsContainer').innerHTML = '<div class="col-12 text-center py-5"><h4>Отзывы не найдены</h4><p>Попробуйте изменить параметры фильтрации</p></div>';
        return;
    }
    
    // Показать отфильтрованные отзывы
    paginatedReviews.forEach(review => {
        review.style.display = 'block';
    });
}

// Фильтрация отзывов
function filterReviews(reviews) {
    if (config.currentFilter === 'all') {
        return Array.from(reviews);
    }
    
    const minRating = parseInt(config.currentFilter);
    return Array.from(reviews).filter(review => {
        const rating = parseInt(review.getAttribute('data-rating'));
        return rating >= minRating;
    });
}

// Сортировка отзывов
function sortReviews(reviews) {
    switch (config.currentSort) {
        case 'newest':
            return reviews.sort((a, b) => {
                const dateA = new Date(a.getAttribute('data-date'));
                const dateB = new Date(b.getAttribute('data-date'));
                return dateB - dateA;
            });
        case 'oldest':
            return reviews.sort((a, b) => {
                const dateA = new Date(a.getAttribute('data-date'));
                const dateB = new Date(b.getAttribute('data-date'));
                return dateA - dateB;
            });
        case 'highest':
            return reviews.sort((a, b) => {
                const ratingA = parseInt(a.getAttribute('data-rating'));
                const ratingB = parseInt(b.getAttribute('data-rating'));
                return ratingB - ratingA || new Date(b.getAttribute('data-date')) - new Date(a.getAttribute('data-date'));
            });
        case 'lowest':
            return reviews.sort((a, b) => {
                const ratingA = parseInt(a.getAttribute('data-rating'));
                const ratingB = parseInt(b.getAttribute('data-rating'));
                return ratingA - ratingB || new Date(b.getAttribute('data-date')) - new Date(a.getAttribute('data-date'));
            });
        default:
            return reviews;
    }
}

// Создание элемента отзыва
function createReviewElement(review) {
    const col = document.createElement('div');
    col.className = 'col-md-6 review-item';
    col.setAttribute('data-rating', review.rating);
    col.setAttribute('data-date', new Date().toISOString().split('T')[0]);
    col.setAttribute('data-service', Object.keys({
        'electrical': 'Электромонтажные работы',
        'plumbing': 'Сантехнические работы',
        'finishing': 'Отделочные работы',
        'complex': 'Комплексный ремонт'
    }).find(key => getServiceName(key) === review.service) || 'other');
    
    col.innerHTML = `
        <div class="review-card card h-100">
            <div class="card-body">
                <div class="review-header">
                    <img src="${review.avatar}" alt="${review.author}" class="review-avatar">
                    <div class="review-meta">
                        <div class="review-author">${review.author}</div>
                        <div class="review-date">${review.date}</div>
                        <div class="review-service">${review.service}</div>
                    </div>
                </div>
                <div class="review-rating">
                    ${generateStarIcons(review.rating)}
                </div>
                <div class="review-text">
                    ${review.text}
                </div>
            </div>
        </div>
    `;
    
    return col;
}

// Генерация иконок звезд
function generateStarIcons(rating) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            html += '<i class="bi bi-star-fill text-warning"></i>';
        } else {
            html += '<i class="bi bi-star text-warning"></i>';
        }
    }
    return html;
}

// Настройка пагинации
function setupPagination() {
    const pagination = document.getElementById('pagination');
    pagination.innerHTML = '';
    
    const allReviews = document.querySelectorAll('.review-item');
    let filteredReviews = filterReviews(allReviews);
    const totalPages = Math.ceil(filteredReviews.length / config.reviewsPerPage);
    
    if (totalPages <= 1) return;
    
    // Кнопка "Назад"
    const prevLi = document.createElement('li');
    prevLi.className = `page-item ${config.currentPage === 1 ? 'disabled' : ''}`;
    prevLi.innerHTML = `<a class="page-link" href="#" data-page="${config.currentPage - 1}">Назад</a>`;
    pagination.appendChild(prevLi);
    
    // Нумерация страниц
    let startPage = Math.max(1, config.currentPage - 2);
    let endPage = Math.min(totalPages, startPage + 4);
    
    if (endPage - startPage < 4) {
        startPage = Math.max(1, endPage - 4);
    }
    
    for (let i = startPage; i <= endPage; i++) {
        const pageLi = document.createElement('li');
        pageLi.className = `page-item ${i === config.currentPage ? 'active' : ''}`;
        pageLi.innerHTML = `<a class="page-link" href="#" data-page="${i}">${i}</a>`;
        pagination.appendChild(pageLi);
    }
    
    // Кнопка "Вперед"
    const nextLi = document.createElement('li');
    nextLi.className = `page-item ${config.currentPage === totalPages ? 'disabled' : ''}`;
    nextLi.innerHTML = `<a class="page-link" href="#" data-page="${config.currentPage + 1}">Вперед</a>`;
    pagination.appendChild(nextLi);
    
    // Обработка кликов по пагинации
    pagination.querySelectorAll('.page-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = parseInt(this.getAttribute('data-page'));
            if (page && page !== config.currentPage) {
                config.currentPage = page;
                displayReviews();
                setupPagination();
                
                // Прокрутка к началу отзывов
                document.getElementById('reviewsContainer').scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}