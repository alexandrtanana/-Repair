// Скрипты для страницы услуг
document.addEventListener('DOMContentLoaded', function() {
    // Плавная прокрутка к разделам при клике на кнопки категорий
    document.querySelectorAll('.category-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Анимация появления секций при скролле
    const serviceSections = document.querySelectorAll('.service-section');
    
    function checkServiceSections() {
        serviceSections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const sectionVisible = 150;
            
            if (sectionTop < window.innerHeight - sectionVisible) {
                section.classList.add('visible');
            }
        });
    }
    
    // Проверяем при загрузке и при скролле
    checkServiceSections();
    window.addEventListener('scroll', checkServiceSections);
    
    // Подсветка активной категории при скролле
    const categoryButtons = document.querySelectorAll('.category-btn');
    const serviceSectionIds = Array.from(serviceSections).map(section => section.id);
    
    function highlightActiveCategory() {
        let currentSectionId = '';
        
        serviceSections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (window.pageYOffset >= sectionTop - 100 && 
                window.pageYOffset < sectionTop + sectionHeight - 100) {
                currentSectionId = section.id;
            }
        });
        
        categoryButtons.forEach(button => {
            button.classList.remove('active');
            if (button.getAttribute('href') === `#${currentSectionId}`) {
                button.classList.add('active');
                button.style.backgroundColor = '#3498db';
                button.style.color = 'white';
            } else {
                button.style.backgroundColor = '';
                button.style.color = '';
            }
        });
    }
    
    window.addEventListener('scroll', highlightActiveCategory);
});