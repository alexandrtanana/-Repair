// Скрипты для страницы "Цены"
document.addEventListener('DOMContentLoaded', function() {
    // Анимация появления элементов при скролле
    const priceItems = document.querySelectorAll('.price-table tbody tr, .calculator-card, .info-item');
    
    function checkPriceItems() {
        priceItems.forEach(item => {
            const itemTop = item.getBoundingClientRect().top;
            const itemVisible = 150;
            
            if (itemTop < window.innerHeight - itemVisible) {
                item.classList.add('visible');
            }
        });
    }
    
    // Проверяем при загрузке и при скролле
    checkPriceItems();
    window.addEventListener('scroll', checkPriceItems);
    
    // Инициализация табов
    const priceTabs = document.querySelector('#priceTabs');
    if (priceTabs) {
        const tabTriggers = [].slice.call(priceTabs.querySelectorAll('button'));
        tabTriggers.forEach(trigger => {
            trigger.addEventListener('click', function() {
                // Можно добавить дополнительную логику при переключении табов
            });
        });
    }
});

// Функция расчета стоимости
function calculatePrice() {
    const roomType = parseFloat(document.getElementById('roomType').value);
    const area = parseFloat(document.getElementById('area').value);
    const repairType = parseFloat(document.getElementById('repairType').value);
    const additionalWorks = parseFloat(document.getElementById('additionalWorks').value);
    
    // Базовая формула расчета
    let totalPrice = (area * repairType * roomType) + additionalWorks;
    
    // Округление до тысяч
    totalPrice = Math.round(totalPrice / 1000) * 1000;
    
    // Форматирование числа с пробелами
    document.getElementById('totalPrice').textContent = totalPrice.toLocaleString('ru-RU');
    
    // Анимация изменения цены
    const priceElement = document.getElementById('totalPrice');
    priceElement.classList.add('price-change');
    setTimeout(() => {
        priceElement.classList.remove('price-change');
    }, 1000);
}

// Инициализация калькулятора при загрузке
document.addEventListener('DOMContentLoaded', function() {
    // Первоначальный расчет
    calculatePrice();
    
    // Слушатели изменений в форме
    document.getElementById('roomType').addEventListener('change', calculatePrice);
    document.getElementById('area').addEventListener('input', calculatePrice);
    document.getElementById('repairType').addEventListener('change', calculatePrice);
    document.getElementById('additionalWorks').addEventListener('change', calculatePrice);
});