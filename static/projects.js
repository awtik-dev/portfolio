// Функциональность для страницы проектов
document.addEventListener('DOMContentLoaded', function() {
    // Фильтрация проектов
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Убираем активный класс у всех кнопок
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Добавляем активный класс текущей кнопке
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Анимируем показ/скрытие проектов
            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // Анимация появления карточек
    projectCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 + index * 100);
    });
    
    // Кнопка "Загрузить еще"
    const loadMoreBtn = document.getElementById('load-more');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            this.innerHTML = '<span class="btn-prompt">></span>loading...';
            this.disabled = true;
            
            // Имитация загрузки
            setTimeout(() => {
                this.innerHTML = '<span class="btn-prompt">></span>no_more_projects';
                this.style.opacity = '0.5';
            }, 1500);
        });
    }
    
    // Эффекты при наведении
    const interactiveElements = document.querySelectorAll('.project-link, .filter-btn, .tech-tag');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.borderColor = '#666';
        });
        
        element.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.borderColor = '';
            }
        });
    });
    
    // Случайное мерцание технологий
    setInterval(() => {
        const randomTech = document.querySelectorAll('.tech-tag');
        if (randomTech.length > 0) {
            const randomIndex = Math.floor(Math.random() * randomTech.length);
            randomTech[randomIndex].style.opacity = '0.7';
            setTimeout(() => {
                randomTech[randomIndex].style.opacity = '1';
            }, 200);
        }
    }, 2000);
    
    // ASCII фон
    const asciiBg = document.getElementById('ascii-bg');
    const chars = '·°∙. ';
    let content = '';
    
    // Создаем ASCII паттерн
    for (let i = 0; i < 2000; i++) {
        if (i % 80 === 0) content += '\n';
        content += chars[Math.floor(Math.random() * chars.length)];
    }
    
    asciiBg.textContent = content;
    
    // Легкая анимация ASCII фона
    function animateASCII() {
        let newContent = '';
        for (let i = 0; i < 2000; i++) {
            if (i % 80 === 0) newContent += '\n';
            if (Math.random() > 0.98) {
                newContent += chars[Math.floor(Math.random() * chars.length)];
            } else {
                newContent += content[i] || ' ';
            }
        }
        asciiBg.textContent = newContent;
        content = newContent;
        
        setTimeout(animateASCII, 100);
    }
    
    animateASCII();
});