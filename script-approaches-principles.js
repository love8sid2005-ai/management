/* ============================================
   ИНТЕРАКТИВНАЯ СХЕМА ПОДХОДОВ И ПРИНЦИПОВ
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    initInteractiveScheme();
});

function initInteractiveScheme() {
    const schemeContainer = document.getElementById('schemeContainer');
    const principlesList = document.getElementById('principlesList');
    const center = document.querySelector('.scheme-center');
    const approachNodes = document.querySelectorAll('.approach-node');
    
    if (!schemeContainer || !principlesList || !center) return;

    // Определение принципов для каждого подхода
    const approachPrinciples = {
        behavioral: [
            'Мотивация сотрудников',
            'Лидерство и стили управления',
            'Эффективные коммуникации',
            'Управление конфликтами',
            'Развитие команды'
        ],
        systemic: [
            'Целостность системы',
            'Взаимосвязь элементов',
            'Взаимодействие со средой',
            'Обратная связь',
            'Адаптивность'
        ],
        process: [
            'Планирование',
            'Организация',
            'Мотивация',
            'Контроль',
            'Координация'
        ],
        situational: [
            'Анализ ситуации',
            'Адаптивность',
            'Гибкость управления',
            'Контекстуальность решений',
            'Динамичность'
        ]
    };

    // Создание соединительных линий
    createConnectionLines(schemeContainer, approachNodes, center);

    // Обработчики событий для узлов
    approachNodes.forEach(node => {
        const approachType = node.getAttribute('data-approach');
        
        node.addEventListener('mouseenter', function() {
            highlightApproach(approachType, approachPrinciples[approachType], true);
        });

        node.addEventListener('mouseleave', function() {
            highlightApproach(approachType, approachPrinciples[approachType], false);
        });
    });
}

function highlightApproach(approachType, principles, isActive) {
    const node = document.querySelector(`[data-approach="${approachType}"]`);
    const center = document.querySelector('.scheme-center');
    const principlesList = document.getElementById('principlesList');
    const lines = document.querySelectorAll(`.connection-line-${approachType}`);

    if (isActive) {
        node.classList.add('active');
        center.classList.add('active');
        
        // Показать принципы
        principlesList.innerHTML = '';
        principles.forEach(principle => {
            const item = document.createElement('div');
            item.className = 'principle-highlight';
            item.textContent = principle;
            principlesList.appendChild(item);
        });

        // Подсветить линии
        lines.forEach(line => {
            line.style.stroke = 'var(--color-gold)';
            line.style.strokeWidth = '3';
            line.style.opacity = '0.8';
        });
    } else {
        node.classList.remove('active');
        center.classList.remove('active');
        principlesList.innerHTML = '';
        
        // Вернуть линии в исходное состояние
        lines.forEach(line => {
            line.style.stroke = 'rgba(212, 175, 55, 0.3)';
            line.style.strokeWidth = '2';
            line.style.opacity = '0.5';
        });
    }
}

function createConnectionLines(container, nodes, center) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'connection-line');
    svg.style.position = 'absolute';
    svg.style.top = '0';
    svg.style.left = '0';
    svg.style.width = '100%';
    svg.style.height = '100%';
    svg.style.pointerEvents = 'none';
    svg.style.zIndex = '1';

    nodes.forEach(node => {
        const approachType = node.getAttribute('data-approach');
        const nodeRect = node.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        const centerRect = center.getBoundingClientRect();

        const nodeX = nodeRect.left - containerRect.left + nodeRect.width / 2;
        const nodeY = nodeRect.top - containerRect.top + nodeRect.height / 2;
        const centerX = centerRect.left - containerRect.left + centerRect.width / 2;
        const centerY = centerRect.top - containerRect.top + centerRect.height / 2;

        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', nodeX);
        line.setAttribute('y1', nodeY);
        line.setAttribute('x2', centerX);
        line.setAttribute('y2', centerY);
        line.setAttribute('stroke', 'rgba(212, 175, 55, 0.3)');
        line.setAttribute('stroke-width', '2');
        line.setAttribute('opacity', '0.5');
        line.setAttribute('class', `connection-line-${approachType}`);
        line.style.transition = 'all 0.3s ease';

        svg.appendChild(line);
    });

    container.appendChild(svg);

    // Обновление линий при изменении размера окна
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function() {
            svg.remove();
            createConnectionLines(container, nodes, center);
        }, 300);
    });
}

