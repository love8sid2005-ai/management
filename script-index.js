/* ============================================
   ИНТЕРАКТИВНАЯ КАРТА ЗНАНИЙ
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    initKnowledgeMap();
});

function initKnowledgeMap() {
    const mapContainer = document.querySelector('.knowledge-map-container');
    const nodesContainer = document.querySelector('.knowledge-nodes');
    const svg = document.getElementById('knowledgeMap');
    
    if (!mapContainer || !nodesContainer || !svg) return;

    // Определение узлов карты знаний
    const nodes = [
        {
            id: 'concepts',
            title: 'Основные понятия',
            description: 'Базовые определения менеджмента',
            link: 'management-concepts.html',
            x: 20,
            y: 20,
            connections: ['history', 'functions']
        },
        {
            id: 'history',
            title: 'История развития',
            description: 'Эволюция менеджмента',
            link: 'history.html',
            x: 50,
            y: 20,
            connections: ['concepts', 'approaches']
        },
        {
            id: 'approaches',
            title: 'Подходы и принципы',
            description: 'Современные подходы',
            link: 'approaches-principles.html',
            x: 80,
            y: 20,
            connections: ['history', 'methods']
        },
        {
            id: 'methods',
            title: 'Методы менеджмента',
            description: 'Инструменты управления',
            link: 'methods.html',
            x: 50,
            y: 50,
            connections: ['approaches', 'functions']
        },
        {
            id: 'functions',
            title: 'Функции менеджмента',
            description: 'Планирование, организация, контроль',
            link: 'functions.html',
            x: 20,
            y: 50,
            connections: ['concepts', 'methods', 'delegation']
        },
        {
            id: 'enterprise',
            title: 'Предприятия',
            description: 'ОПФ организаций',
            link: 'enterprise.html',
            x: 20,
            y: 80,
            connections: ['environment']
        },
        {
            id: 'environment',
            title: 'Внутренняя среда',
            description: 'Структура управления',
            link: 'internal-environment.html',
            x: 50,
            y: 80,
            connections: ['enterprise', 'delegation']
        },
        {
            id: 'delegation',
            title: 'Делегирование',
            description: 'Централизация и децентрализация',
            link: 'delegation.html',
            x: 80,
            y: 80,
            connections: ['functions', 'environment']
        }
    ];

    // Создание SVG для связей
    const svgNS = 'http://www.w3.org/2000/svg';
    const connections = new Set();
    
    nodes.forEach(node => {
        node.connections.forEach(connId => {
            const connectionKey = [node.id, connId].sort().join('-');
            if (!connections.has(connectionKey)) {
                connections.add(connectionKey);
                const targetNode = nodes.find(n => n.id === connId);
                if (targetNode) {
                    drawConnection(svg, node, targetNode);
                }
            }
        });
    });

    // Создание узлов
    nodes.forEach(node => {
        createNode(node, nodesContainer, nodes);
    });

    // Функция для рисования связи
    function drawConnection(svgElement, node1, node2) {
        const container = mapContainer;
        const width = container.offsetWidth;
        const height = container.offsetHeight;
        
        const x1 = (node1.x / 100) * width;
        const y1 = (node1.y / 100) * height;
        const x2 = (node2.x / 100) * width;
        const y2 = (node2.y / 100) * height;

        const line = document.createElementNS(svgNS, 'line');
        line.setAttribute('x1', x1);
        line.setAttribute('y1', y1);
        line.setAttribute('x2', x2);
        line.setAttribute('y2', y2);
        line.setAttribute('class', 'connection-line');
        line.setAttribute('data-from', node1.id);
        line.setAttribute('data-to', node2.id);
        
        svgElement.appendChild(line);
    }

    // Функция для создания узла
    function createNode(nodeData, container, allNodes) {
        const containerEl = mapContainer;
        const width = containerEl.offsetWidth;
        const height = containerEl.offsetHeight;
        
        // Проверка на мобильное устройство
        const isMobile = window.innerWidth <= 768;
        
        const node = document.createElement('div');
        node.className = 'knowledge-node';
        node.id = `node-${nodeData.id}`;
        
        if (isMobile) {
            // На мобильных не устанавливаем позиционирование - будет flex layout
            node.style.position = 'relative';
        } else {
            // На десктопе используем абсолютное позиционирование
            node.style.left = `${(nodeData.x / 100) * width - 90}px`;
            node.style.top = `${(nodeData.y / 100) * height - 60}px`;
        }
        
        node.innerHTML = `
            <div class="knowledge-node-title">${nodeData.title}</div>
            <div class="knowledge-node-description">${nodeData.description}</div>
            <a href="${nodeData.link}" class="knowledge-node-link">Перейти →</a>
        `;

        // Обработчики событий (только для десктопа)
        if (!isMobile) {
            node.addEventListener('mouseenter', function() {
                highlightNode(nodeData.id, allNodes, true);
            });

            node.addEventListener('mouseleave', function() {
                highlightNode(nodeData.id, allNodes, false);
            });
        } else {
            // На мобильных добавляем touch-эффект
            node.addEventListener('touchstart', function() {
                this.classList.add('active');
            });
            
            node.addEventListener('touchend', function() {
                setTimeout(() => {
                    this.classList.remove('active');
                }, 200);
            });
        }

        container.appendChild(node);
    }

    // Функция для подсветки узла и его связей
    function highlightNode(nodeId, allNodes, isActive) {
        const node = document.getElementById(`node-${nodeId}`);
        if (!node) return;

        if (isActive) {
            node.classList.add('active');
            
            // Подсветка связей
            const nodeData = allNodes.find(n => n.id === nodeId);
            if (nodeData) {
                nodeData.connections.forEach(connId => {
                    const lines = svg.querySelectorAll(`.connection-line[data-from="${nodeId}"][data-to="${connId}"], .connection-line[data-from="${connId}"][data-to="${nodeId}"]`);
                    lines.forEach(line => line.classList.add('active'));
                    
                    const connectedNode = document.getElementById(`node-${connId}`);
                    if (connectedNode) {
                        connectedNode.style.opacity = '1';
                        connectedNode.style.transform = 'scale(1.05)';
                    }
                });
            }
        } else {
            node.classList.remove('active');
            
            // Убрать подсветку связей
            const lines = svg.querySelectorAll('.connection-line.active');
            lines.forEach(line => line.classList.remove('active'));
            
            // Вернуть узлы в исходное состояние
            allNodes.forEach(n => {
                const connectedNode = document.getElementById(`node-${n.id}`);
                if (connectedNode && n.id !== nodeId) {
                    connectedNode.style.opacity = '';
                    connectedNode.style.transform = '';
                }
            });
        }
    }

    // Адаптация при изменении размера окна
    let resizeTimeout;
    let lastWidth = window.innerWidth;
    
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function() {
            const currentWidth = window.innerWidth;
            // Пересоздавать только если перешли границу мобильного/десктоп
            if ((lastWidth <= 768 && currentWidth > 768) || (lastWidth > 768 && currentWidth <= 768)) {
                nodesContainer.innerHTML = '';
                svg.innerHTML = '';
                initKnowledgeMap();
            } else {
                // Просто обновить позиции
                const isMobile = currentWidth <= 768;
                if (!isMobile) {
                    nodes.forEach(nodeData => {
                        const node = document.getElementById(`node-${nodeData.id}`);
                        if (node) {
                            const containerEl = mapContainer;
                            const width = containerEl.offsetWidth;
                            const height = containerEl.offsetHeight;
                            node.style.left = `${(nodeData.x / 100) * width - 90}px`;
                            node.style.top = `${(nodeData.y / 100) * height - 60}px`;
                        }
                    });
                }
            }
            lastWidth = currentWidth;
        }, 300);
    });
}

// Анимация статистики
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateStat = () => {
            current += increment;
            if (current < target) {
                stat.textContent = Math.floor(current);
                requestAnimationFrame(updateStat);
            } else {
                stat.textContent = target;
            }
        };
        
        // Запуск анимации при появлении в viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateStat();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(stat);
    });
}

// Инициализация анимации статистики
document.addEventListener('DOMContentLoaded', function() {
    animateStats();
});

