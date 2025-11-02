// ASCII арт фон вместо матрицы
document.addEventListener('DOMContentLoaded', function() {
    const asciiBg = document.getElementById('ascii-bg');
    const chars = '·°∙. ';
    let content = '';
    
    // Создаем ASCII паттерн
    for (let i = 0; i < 2000; i++) {
        if (i % 80 === 0) content += '\n';
        content += chars[Math.floor(Math.random() * chars.length)];
    }
    
    asciiBg.textContent = content;
    
    // Легкая анимация
    function animateASCII() {
        let newContent = '';
        for (let i = 0; i < 2000; i++) {
            if (i % 80 === 0) newContent += '\n';
            // Случайно обновляем некоторые символы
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