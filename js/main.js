// Подсветка активного раздела в правой панели
function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.sidebar-nav a');

    if (sections.length === 0 || navLinks.length === 0) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Убираем активный класс у всех ссылок
                navLinks.forEach(link => link.classList.remove('active'));

                // Добавляем активный класс к соответствующей ссылке
                const id = entry.target.getAttribute('id');
                const activeLink = document.querySelector(`.sidebar-nav a[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '-100px 0px -100px 0px'
    });

    sections.forEach(section => {
        observer.observe(section);
    });
}

// Плавная прокрутка для ссылок в правой панели
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    if (navLinks.length === 0) return;

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Функционал модального окна для галереи
function initImageModal() {
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    const captionText = document.getElementById("modalCaption");
    const closeBtn = document.querySelector(".close");
    const prevBtn = document.querySelector(".modal-arrow.prev");
    const nextBtn = document.querySelector(".modal-arrow.next");
    const galleryImages = Array.from(document.querySelectorAll('.gallery img'));
    let currentIndex = 0;

    function showImage(index) {
        if (!galleryImages.length) return;
        const normalizedIndex = (index + galleryImages.length) % galleryImages.length;
        const img = galleryImages[normalizedIndex];
        modalImg.src = img.src;
        captionText.textContent = img.alt || "Ледокол 'Ангара'";
        currentIndex = normalizedIndex;
    }

    // Добавляем обработчики для всех картинок в галереях
    galleryImages.forEach((img, index) => {
        img.addEventListener('click', function() {
            modal.style.display = "block";
            showImage(index);
        });
    });

    // Закрытие модального окна
    closeBtn.addEventListener('click', function() {
        modal.style.display = "none";
    });

    // Закрытие при клике вне картинки
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });

    // Навигация стрелками
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            showImage(currentIndex - 1);
        });

        nextBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            showImage(currentIndex + 1);
        });
    }

    // Закрытие по ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === "Escape" && modal.style.display === "block") {
            modal.style.display = "none";
        }

        if (e.key === "ArrowLeft" && modal.style.display === "block") {
            showImage(currentIndex - 1);
        }

        if (e.key === "ArrowRight" && modal.style.display === "block") {
            showImage(currentIndex + 1);
        }
    });
}

// Функционал интерактивной карты
function initMap() {
    let box = document.querySelectorAll('.box');
    let popupBg = document.querySelector('.info__bg');
    let popup_photo = document.querySelector('.info__photo');
    let popup_title = document.querySelector('.info_title');
    let popup_text = document.querySelector('.info_text');
    let tooltip = document.querySelector('.tooltip');

    if (!box.length || !popupBg) return;

    box.forEach((item) => {
        item.addEventListener('click', function() {
            popup_title.textContent = this.getAttribute('data-title');
            popup_photo.setAttribute('src', this.getAttribute('data-photo'));
            popup_text.textContent = this.getAttribute('data-text');
            popupBg.classList.add('active');

            // Добавляем кнопку закрытия для мобильных
            addCloseButtonToMapPopup();
        });

        // Остальной код для десктопа...
    });

    // Закрытие по клику на фон
    document.addEventListener('click', (e) => {
        if(e.target === popupBg) {
            popupBg.classList.remove('active');
        }
    });

    // Закрытие по ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === "Escape" && popupBg.classList.contains('active')) {
            popupBg.classList.remove('active');
        }
    });
}

// Добавляем кнопку закрытия для мобильных
function addCloseButtonToMapPopup() {
    const popupBg = document.querySelector('.info__bg');
    const existingCloseBtn = popupBg.querySelector('.map-close-btn');

    if (existingCloseBtn) return; // Если кнопка уже есть, не добавляем

    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '×';
    closeBtn.className = 'map-close-btn';
    closeBtn.style.cssText = `
        position: absolute;
        top: 10px;
        right: 15px;
        background: #ff4444;
        color: white;
        border: none;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        font-size: 24px;
        font-weight: bold;
        cursor: pointer;
        z-index: 1002;
        display: none;
    `;

    closeBtn.addEventListener('click', function() {
        popupBg.classList.remove('active');
    });

    popupBg.appendChild(closeBtn);

    // Показываем кнопку только на мобильных
    if (window.innerWidth <= 768) {
        closeBtn.style.display = 'block';
    }

    // Обновляем при изменении размера окна
    window.addEventListener('resize', function() {
        if (window.innerWidth <= 768) {
            closeBtn.style.display = 'block';
        } else {
            closeBtn.style.display = 'none';
        }
    });
}

// Анимация появления элементов при скролле
function initScrollAnimations() {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".fade-in, .gallery img").forEach(el => {
        observer.observe(el);
    });
}

// Ленивая загрузка картинок и мелкие оптимизации под телефон
function optimizeImagesForMobile() {
    document.querySelectorAll('.gallery img').forEach(img => {
        if (!img.hasAttribute('loading')) {
            img.setAttribute('loading', 'lazy');
        }
    });
}

// Функционал переключения темы (облегченная версия)
function initThemeSwitcher() {
    // Функция для применения темы
    function applyTheme(themeName) {
        document.documentElement.className = themeName;
        try {
            if (typeof(Storage) !== "undefined" && localStorage) {
                localStorage.setItem('theme', themeName);
            }
        } catch(e) {
            console.warn('Не удалось сохранить тему в localStorage:', e);
        }
        
        // Синхронизируем все переключатели
        const sliders = document.querySelectorAll('.theme-slider');
        const isDark = themeName === 'theme-dark';
        sliders.forEach(slider => {
            slider.checked = isDark;
        });
    }
    
    // Функция для переключения темы
    function toggleTheme() {
        let currentTheme = document.documentElement.className;
        if (!currentTheme || currentTheme === '') {
            try {
                if (typeof(Storage) !== "undefined" && localStorage) {
                    currentTheme = localStorage.getItem('theme') || 'theme-light';
                } else {
                    currentTheme = 'theme-light';
                }
            } catch(e) {
                currentTheme = 'theme-light';
            }
        }
        const newTheme = currentTheme === 'theme-dark' ? 'theme-light' : 'theme-dark';
        applyTheme(newTheme);
    }
    
    // Находим все переключатели
    const sliders = document.querySelectorAll('.theme-slider');
    
    // Добавляем обработчики
    sliders.forEach(slider => {
        slider.addEventListener('change', toggleTheme);
    });
    
    // Применяем сохраненную тему или тему по умолчанию (если еще не применена inline-скриптом)
    const currentTheme = document.documentElement.className;
    if (!currentTheme || currentTheme === '') {
        try {
            if (typeof(Storage) !== "undefined" && localStorage) {
                const savedTheme = localStorage.getItem('theme') || 'theme-light';
                applyTheme(savedTheme);
            } else {
                applyTheme('theme-light');
            }
        } catch(e) {
            applyTheme('theme-light');
        }
    } else {
        // Синхронизируем переключатели с текущей темой
        const isDark = currentTheme === 'theme-dark';
        sliders.forEach(slider => {
            slider.checked = isDark;
        });
    }
}

// Функционал поиска по статьям
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    if (!searchInput || !searchResults) return;

    // Данные о статьях для поиска
    const articlesData = [
        {
            title: 'Ледокол «Ангара»',
            url: 'angara.html',
            description: 'История уникального ледокола, сохранившегося до наших дней. Узнайте о технических характеристиках, драматической истории и втором рождении этого легендарного судна.',
            keywords: ['ледокол', 'ангара', 'байкал', 'история', 'технические данные', 'драматическая история', 'маршруты', 'второе рождение', 'музей']
        },
        {
            title: 'Кругобайкальская железная дорога',
            url: 'railway.html',
            description: 'Исследуйте историю одной из самых живописных железных дорог России. Уникальное инженерное сооружение, построенное в начале XX века и ставшее частью Транссибирской магистрали.',
            keywords: ['кругобайкальская', 'железная дорога', 'кбжд', 'транссиб', 'строительство', 'тоннели', 'мосты', 'станции', 'байкал']
        }
    ];

    function performSearch(query) {
        if (!query || query.trim().length < 2) {
            searchResults.classList.remove('active');
            return;
        }

        const lowerQuery = query.toLowerCase().trim();
        const results = [];

        articlesData.forEach(article => {
            const titleMatch = article.title.toLowerCase().includes(lowerQuery);
            const descMatch = article.description.toLowerCase().includes(lowerQuery);
            const keywordMatch = article.keywords.some(keyword => keyword.toLowerCase().includes(lowerQuery));

            if (titleMatch || descMatch || keywordMatch) {
                results.push(article);
            }
        });

        displayResults(results);
    }

    function displayResults(results) {
        if (results.length === 0) {
            searchResults.innerHTML = '<div class="search-result-item"><p>Ничего не найдено</p></div>';
            searchResults.classList.add('active');
            return;
        }

        searchResults.innerHTML = results.map(article => `
            <div class="search-result-item">
                <a href="${article.url}" class="result-link">
                    <h4>${article.title}</h4>
                    <p>${article.description}</p>
                </a>
            </div>
        `).join('');

        searchResults.classList.add('active');
    }

    // Обработчик ввода
    let searchTimeout;
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            performSearch(this.value);
        }, 300);
    });

    // Закрытие результатов при клике вне области поиска
    document.addEventListener('click', function(e) {
        const searchContainer = searchInput.closest('.search-container');
        if (searchContainer && !searchContainer.contains(e.target)) {
            searchResults.classList.remove('active');
        }
    });

    // Закрытие при нажатии Escape
    searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            searchResults.classList.remove('active');
            this.blur();
        }
    });
}

// Прогресс-бар чтения
function initReadingProgress() {
    const progressBar = document.querySelector('.reading-progress-bar');
    if (!progressBar) return;

    function updateProgress() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = documentHeight - windowHeight;
        const progress = (scrollTop / scrollHeight) * 100;
        
        progressBar.style.width = Math.min(progress, 100) + '%';
    }

    window.addEventListener('scroll', updateProgress);
    window.addEventListener('resize', updateProgress);
    updateProgress();
}

// Кнопка "Наверх"
function initScrollToTop() {
    const scrollButton = document.getElementById('scrollToTop');
    if (!scrollButton) return;

    const sidebarNav = document.querySelector('.sidebar-nav');
    
    // Функция для обновления позиции кнопки относительно навигационной панели
    function updateButtonPosition() {
        if (!sidebarNav) return;
        
        const isMobile = window.innerWidth <= 768;
        
        // Получаем позицию и размеры боковой панели
        const sidebarRect = sidebarNav.getBoundingClientRect();
        const sidebarCenterX = sidebarRect.left + (sidebarRect.width / 2);
        
        if (isMobile) {
            // На мобильных: панель внизу, кнопка выше неё
            const buttonOffset = 15;
            scrollButton.style.top = 'auto';
            scrollButton.style.bottom = (window.innerHeight - sidebarRect.top + buttonOffset) + 'px';
            scrollButton.style.right = 'auto';
            scrollButton.style.left = sidebarCenterX + 'px';
            scrollButton.style.transform = 'translateX(-50%)';
            scrollButton.style.marginLeft = '0';
        } else {
            // На десктопе: панель справа по центру, кнопка под ней
            const sidebarBottom = sidebarRect.bottom;
            const buttonOffset = 15; // Отступ от панели
            scrollButton.style.top = (sidebarBottom + buttonOffset) + 'px';
            scrollButton.style.bottom = 'auto';
            scrollButton.style.right = 'auto';
            scrollButton.style.left = sidebarCenterX + 'px';
            scrollButton.style.transform = 'translateX(-50%)';
            scrollButton.style.marginLeft = '0';
        }
    }

    function toggleButton() {
        if (window.pageYOffset > 300) {
            scrollButton.classList.add('visible');
        } else {
            scrollButton.classList.remove('visible');
        }
    }

    scrollButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Обновляем позицию при загрузке, изменении размера окна и прокрутке
    updateButtonPosition();
    window.addEventListener('resize', updateButtonPosition);
    window.addEventListener('scroll', function() {
        toggleButton();
        updateButtonPosition();
    });
    toggleButton();
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    try {
        highlightActiveSection();
    } catch(e) { console.error('Ошибка highlightActiveSection:', e); }
    
    try {
        initSmoothScroll();
    } catch(e) { console.error('Ошибка initSmoothScroll:', e); }
    
    try {
        initImageModal();
    } catch(e) { console.error('Ошибка initImageModal:', e); }
    
    try {
        initMap();
    } catch(e) { console.error('Ошибка initMap:', e); }
    
    try {
        initScrollAnimations();
    } catch(e) { console.error('Ошибка initScrollAnimations:', e); }
    
    try {
        initThemeSwitcher();
    } catch(e) { console.error('Ошибка initThemeSwitcher:', e); }
    
    try {
        optimizeImagesForMobile();
    } catch(e) { console.error('Ошибка optimizeImagesForMobile:', e); }
    
    try {
        initSearch();
    } catch(e) { console.error('Ошибка initSearch:', e); }
    
    try {
        initReadingProgress();
    } catch(e) { console.error('Ошибка initReadingProgress:', e); }
    
    try {
        initScrollToTop();
    } catch(e) { console.error('Ошибка initScrollToTop:', e); }
    
    console.log('Инициализация завершена');
});