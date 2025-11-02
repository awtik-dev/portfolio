// Анимации для терминала в черно-белой теме
document.addEventListener('DOMContentLoaded', function() {
    // Постепенное появление контента
    const contentBlocks = document.querySelectorAll('.command-block');
    
    contentBlocks.forEach((block, index) => {
        block.style.opacity = '0';
        block.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            block.style.transition = 'all 0.4s ease';
            block.style.opacity = '1';
            block.style.transform = 'translateY(0)';
        }, index * 150);
    });
    
    // Эффекты при наведении
    const interactiveElements = document.querySelectorAll('.nav-link, .term-btn, .skill-item');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.borderColor = '#666';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.borderColor = '';
        });
    });
    
    // Имитация печати для первого блока
    function typeWriter(element, text, speed = 30) {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }
    
    // Печатаем первую команду
    const firstCommand = document.querySelector('.command');
    if (firstCommand) {
        const originalText = firstCommand.textContent;
        setTimeout(() => {
            typeWriter(firstCommand, originalText, 60);
        }, 500);
    }
    
    // Эффект мерцания для некоторых элементов
    setInterval(() => {
        const randomElement = document.querySelector('.skill-item:nth-child(' + 
            Math.floor(Math.random() * 7 + 1) + ')');
        if (randomElement) {
            randomElement.style.opacity = '0.7';
            setTimeout(() => {
                randomElement.style.opacity = '1';
            }, 200);
        }
    }, 3000);
});