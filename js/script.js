  // Анимация появления элементов при скролле
        document.addEventListener('DOMContentLoaded', function() {
            const fadeElements = document.querySelectorAll('.fade-in');
            
            function checkFade() {
                fadeElements.forEach(element => {
                    const elementTop = element.getBoundingClientRect().top;
                    const elementVisible = 150;
                    
                    if (elementTop < window.innerHeight - elementVisible) {
                        element.classList.add('visible');
                    }
                });
            }
            
            // Проверяем при загрузке и при скролле
            checkFade();
            window.addEventListener('scroll', checkFade);
            
            // Кнопка наверх
            const scrollButton = document.querySelector('.scroll-top');
            
            window.addEventListener('scroll', () => {
                if (window.pageYOffset > 300) {
                    scrollButton.classList.add('visible');
                    document.querySelector('.navbar').classList.add('scrolled');
                } else {
                    scrollButton.classList.remove('visible');
                    document.querySelector('.navbar').classList.remove('scrolled');
                }
            });
            
            scrollButton.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
            
            // Обработка выбора услуги в модальном окне
            const orderModal = document.getElementById('orderModal');
            orderModal.addEventListener('show.bs.modal', function(event) {
                const button = event.relatedTarget;
                const service = button.getAttribute('data-service');
                
                if (service) {
                    const serviceSelect = document.getElementById('serviceType');
                    serviceSelect.value = service;
                }
            });
            
            // Маска для телефона
            const phoneInput = document.getElementById('clientPhone');
            phoneInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                
                if (value.startsWith('375')) {
                    value = value.substring(3);
                }
                
                let formattedValue = '+375 (';
                
                if (value.length > 0) {
                    formattedValue += value.substring(0, 2);
                }
                if (value.length > 2) {
                    formattedValue += ') ' + value.substring(2, 5);
                }
                if (value.length > 5) {
                    formattedValue += ' ' + value.substring(5, 7);
                }
                if (value.length > 7) {
                    formattedValue += ' ' + value.substring(7, 9);
                }
                
                e.target.value = formattedValue;
            });
        });
        
        // Функция отправки формы
        function submitOrder() {
            const form = document.getElementById('orderForm');
            
            if (form.checkValidity()) {
                // Здесь можно добавить отправку данных на сервер
                const serviceType = document.getElementById('serviceType').value;
                const clientName = document.getElementById('clientName').value;
                const clientPhone = document.getElementById('clientPhone').value;
                
                alert(`Спасибо, ${clientName}! Ваша заявка на "${serviceType}" принята. Мы свяжемся с вами по номеру ${clientPhone} в ближайшее время.`);
                
                // Закрываем модальное окно
                const modal = bootstrap.Modal.getInstance(document.getElementById('orderModal'));
                modal.hide();
                
                // Очищаем форму
                form.reset();
            } else {
                form.reportValidity();
            }
        }