/* ============================================
   АНИМИРОВАННЫЙ ЦИКЛ МЕНЕДЖМЕНТА (PDCA)
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    initCycle();
});

function initCycle() {
    const startButton = document.getElementById('startCycle');
    const resetButton = document.getElementById('resetCycle');
    const cycleContainer = document.getElementById('cycleContainer');
    const cycleInfo = document.getElementById('cycleInfo');
    
    if (!startButton || !resetButton || !cycleContainer) return;

    const stages = ['plan', 'do', 'check', 'act'];
    const stageDetails = {
        plan: {
            title: 'Планирование',
            description: 'Определение целей, разработка стратегии, составление планов и бюджетов. Анализ ресурсов и возможностей.',
            tools: 'SWOT-анализ, бюджетирование, прогнозирование, целеполагание (SMART)'
        },
        do: {
            title: 'Организация',
            description: 'Создание структуры, распределение задач и ресурсов, делегирование полномочий, координация деятельности.',
            tools: 'Организационная структура, делегирование, координация, регламентация процессов'
        },
        check: {
            title: 'Контроль',
            description: 'Мониторинг выполнения планов, измерение результатов, сравнение с целями, выявление отклонений.',
            tools: 'KPI, отчетность, аудит, обратная связь, анализ показателей'
        },
        act: {
            title: 'Корректировка',
            description: 'Анализ результатов контроля, принятие решений об изменениях, внесение улучшений, запуск нового цикла.',
            tools: 'Анализ причин отклонений, корректирующие действия, непрерывное улучшение'
        }
    };

    let currentStage = 0;
    let isRunning = false;
    let cycleInterval = null;

    // Создание стрелок между этапами
    createCycleArrows(cycleContainer);

    startButton.addEventListener('click', function() {
        if (isRunning) return;
        startCycle();
    });

    resetButton.addEventListener('click', function() {
        resetCycle();
    });

    function startCycle() {
        isRunning = true;
        startButton.disabled = true;
        currentStage = 0;
        cycleInfo.classList.add('active');
        
        // Сброс всех этапов
        stages.forEach(stage => {
            const stageEl = document.querySelector(`[data-stage="${stage}"]`);
            if (stageEl) {
                stageEl.classList.remove('active', 'completed');
            }
        });

        // Запуск анимации
        animateStage(0);
    }

    function animateStage(stageIndex) {
        if (stageIndex >= stages.length) {
            // Цикл завершен, запускаем заново
            setTimeout(() => {
                resetCycle();
                setTimeout(() => startCycle(), 500);
            }, 2000);
            return;
        }

        const stage = stages[stageIndex];
        const stageEl = document.querySelector(`[data-stage="${stage}"]`);
        const arrow = document.querySelector(`.arrow-${stages[stageIndex]}-to-${stages[(stageIndex + 1) % stages.length]}`);
        
        if (!stageEl) return;

        // Активация текущего этапа
        stageEl.classList.add('active');
        
        // Обновление информации
        const details = stageDetails[stage];
        updateCycleInfo(details);

        // Активация стрелки
        if (arrow) {
            arrow.classList.add('active');
        }

        // Переход к следующему этапу через 3 секунды
        setTimeout(() => {
            stageEl.classList.remove('active');
            stageEl.classList.add('completed');
            
            if (arrow) {
                arrow.classList.remove('active');
            }
            
            animateStage(stageIndex + 1);
        }, 3000);
    }

    function updateCycleInfo(details) {
        cycleInfo.innerHTML = `
            <div>
                <h3 style="color: var(--color-gold); margin-bottom: 0.5rem;">${details.title}</h3>
                <p style="margin-bottom: 1rem;">${details.description}</p>
                <p style="font-size: 0.9rem; color: var(--color-text-gray);"><strong>Инструменты:</strong> ${details.tools}</p>
            </div>
        `;
    }

    function resetCycle() {
        isRunning = false;
        startButton.disabled = false;
        currentStage = 0;
        cycleInfo.classList.remove('active');
        cycleInfo.innerHTML = '<p>Нажмите "Запустить цикл" для начала анимации</p>';

        // Сброс всех этапов
        stages.forEach(stage => {
            const stageEl = document.querySelector(`[data-stage="${stage}"]`);
            if (stageEl) {
                stageEl.classList.remove('active', 'completed');
            }
        });

        // Сброс стрелок
        const arrows = document.querySelectorAll('.cycle-arrow path');
        arrows.forEach(arrow => arrow.classList.remove('active'));
    }

    function createCycleArrows(container) {
        const svg = document.getElementById('cycleArrow');
        if (!svg) return;

        const containerRect = container.getBoundingClientRect();
        const centerX = containerRect.width / 2;
        const centerY = containerRect.height / 2;
        const radius = 150;

        // Стрелка от Plan к Do (сверху вправо)
        const arrow1 = createArrow(
            centerX, 100,
            centerX + radius, centerY,
            'arrow-plan-to-do'
        );
        svg.appendChild(arrow1);

        // Стрелка от Do к Check (справа вниз)
        const arrow2 = createArrow(
            centerX + radius, centerY,
            centerX, containerRect.height - 100,
            'arrow-do-to-check'
        );
        svg.appendChild(arrow2);

        // Стрелка от Check к Act (снизу влево)
        const arrow3 = createArrow(
            centerX, containerRect.height - 100,
            centerX - radius, centerY,
            'arrow-check-to-act'
        );
        svg.appendChild(arrow3);

        // Стрелка от Act к Plan (слева вверх)
        const arrow4 = createArrow(
            centerX - radius, centerY,
            centerX, 100,
            'arrow-act-to-plan'
        );
        svg.appendChild(arrow4);
    }

    function createArrow(x1, y1, x2, y2, className) {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        
        // Создаем кривую Безье для плавной стрелки
        const midX = (x1 + x2) / 2;
        const midY = (y1 + y2) / 2;
        const dx = x2 - x1;
        const dy = y2 - y1;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const offset = 20;
        
        const controlX1 = x1 + (dx / dist) * offset;
        const controlY1 = y1 + (dy / dist) * offset;
        const controlX2 = x2 - (dx / dist) * offset;
        const controlY2 = y2 - (dy / dist) * offset;
        
        const d = `M ${x1} ${y1} C ${controlX1} ${controlY1}, ${controlX2} ${controlY2}, ${x2} ${y2}`;
        path.setAttribute('d', d);
        path.setAttribute('class', className);
        
        // Добавляем наконечник стрелки
        const angle = Math.atan2(y2 - y1, x2 - x1);
        const arrowLength = 10;
        const arrowAngle = Math.PI / 6;
        
        const arrowX1 = x2 - arrowLength * Math.cos(angle - arrowAngle);
        const arrowY1 = y2 - arrowLength * Math.sin(angle - arrowAngle);
        const arrowX2 = x2 - arrowLength * Math.cos(angle + arrowAngle);
        const arrowY2 = y2 - arrowLength * Math.sin(angle + arrowAngle);
        
        const arrowHead = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        arrowHead.setAttribute('d', `M ${x2} ${y2} L ${arrowX1} ${arrowY1} M ${x2} ${y2} L ${arrowX2} ${arrowY2}`);
        arrowHead.setAttribute('class', className);
        arrowHead.style.stroke = 'inherit';
        arrowHead.style.strokeWidth = '3';
        arrowHead.style.fill = 'none';
        arrowHead.style.opacity = '0';
        arrowHead.style.transition = 'opacity 0.3s ease';
        
        // Обновление наконечника при активации
        const originalAddClass = path.classList.add.bind(path.classList);
        path.classList.add = function(...args) {
            originalAddClass(...args);
            if (args[0] === 'active') {
                arrowHead.style.opacity = '1';
            }
        };
        
        const originalRemoveClass = path.classList.remove.bind(path.classList);
        path.classList.remove = function(...args) {
            originalRemoveClass(...args);
            if (args[0] === 'active') {
                arrowHead.style.opacity = '0';
            }
        };
        
        return path;
    }
}

