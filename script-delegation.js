/* ============================================
   СИМУЛЯТОР БАЛАНСА ВЛАСТИ
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    initBalanceSimulator();
    initDelegationPrinciples();
});

function initBalanceSimulator() {
    const centralizationSlider = document.getElementById('centralizationSlider');
    const trustSlider = document.getElementById('trustSlider');
    const centralizationValue = document.getElementById('centralizationValue');
    const trustValue = document.getElementById('trustValue');
    const resultType = document.getElementById('resultType');
    const resultDescription = document.getElementById('resultDescription');
    const featuresList = document.getElementById('featuresList');
    const consequencesList = document.getElementById('consequencesList');

    if (!centralizationSlider || !trustSlider) return;

    function updateSimulator() {
        const centralization = parseInt(centralizationSlider.value);
        const trust = parseInt(trustSlider.value);

        centralizationValue.textContent = `${centralization}%`;
        trustValue.textContent = `${trust}%`;

        const result = determineManagementType(centralization, trust);
        
        resultType.innerHTML = `<h3>${result.type}</h3>`;
        resultDescription.innerHTML = `<p>${result.description}</p>`;
        featuresList.innerHTML = result.features.map(f => `<li>${f}</li>`).join('');
        consequencesList.innerHTML = result.consequences.map(c => `<li>${c}</li>`).join('');
    }

    centralizationSlider.addEventListener('input', updateSimulator);
    trustSlider.addEventListener('input', updateSimulator);
    
    // Начальное обновление
    updateSimulator();
}

function determineManagementType(centralization, trust) {
    // Определение типа управления на основе значений ползунков
    if (centralization >= 70 && trust <= 30) {
        return {
            type: 'Жесткая централизация',
            description: 'Высокая концентрация власти на верхних уровнях с минимальным доверием к сотрудникам. Строгий контроль всех процессов.',
            features: [
                'Все решения принимаются наверху',
                'Минимальное делегирование',
                'Строгий контроль выполнения',
                'Четкие инструкции и регламенты',
                'Быстрая координация'
            ],
            consequences: [
                'Медленное принятие решений',
                'Перегрузка руководства',
                'Низкая инициатива сотрудников',
                'Высокая предсказуемость',
                'Слабая мотивация персонала'
            ]
        };
    }

    if (centralization <= 30 && trust >= 70) {
        return {
            type: 'Полная децентрализация',
            description: 'Максимальное распределение полномочий с высоким доверием к сотрудникам. Минимальный контроль сверху.',
            features: [
                'Решения принимаются на местах',
                'Широкое делегирование',
                'Высокое доверие к сотрудникам',
                'Минимальный контроль',
                'Развитие инициативы'
            ],
            consequences: [
                'Быстрое принятие решений',
                'Высокая мотивация сотрудников',
                'Риск несогласованности',
                'Сложность координации',
                'Возможные конфликты интересов'
            ]
        };
    }

    if (centralization >= 70 && trust >= 70) {
        return {
            type: 'Централизованное доверие',
            description: 'Высокая централизация при высоком доверии. Руководство принимает решения, но доверяет исполнителям.',
            features: [
                'Стратегические решения наверху',
                'Доверие к качеству исполнения',
                'Четкое видение и направление',
                'Высокая лояльность',
                'Эффективная координация'
            ],
            consequences: [
                'Стабильное развитие',
                'Единообразие действий',
                'Сильная корпоративная культура',
                'Медленная адаптация к изменениям',
                'Зависимость от руководства'
            ]
        };
    }

    if (centralization <= 30 && trust <= 30) {
        return {
            type: 'Децентрализованный контроль',
            description: 'Низкая централизация с минимальным доверием. Полномочия распределены, но контроль строгий.',
            features: [
                'Распределение полномочий',
                'Строгий контроль выполнения',
                'Детальная отчетность',
                'Микроуправление',
                'Быстрая реакция на местах'
            ],
            consequences: [
                'Быстрые решения на местах',
                'Высокий уровень контроля',
                'Низкая мотивация',
                'Перегрузка отчетностью',
                'Риск конфликтов'
            ]
        };
    }

    // Сбалансированные варианты
    if (Math.abs(centralization - 50) <= 20 && Math.abs(trust - 50) <= 20) {
        return {
            type: 'Сбалансированное управление',
            description: 'Оптимальный баланс между централизацией и децентрализацией, контролем и доверием. Гибкий подход к управлению.',
            features: [
                'Стратегические решения централизованы',
                'Оперативные решения децентрализованы',
                'Умеренный контроль',
                'Развитие инициативы',
                'Эффективная координация'
            ],
            consequences: [
                'Стабильная работа организации',
                'Умеренная скорость решений',
                'Хорошая мотивация сотрудников',
                'Гибкость в управлении',
                'Оптимальная эффективность'
            ]
        };
    }

    // Промежуточные варианты
    if (centralization > 50 && trust < 50) {
        return {
            type: 'Централизация с контролем',
            description: 'Высокая централизация решений при умеренном контроле. Руководство принимает ключевые решения, но контролирует исполнение.',
            features: [
                'Ключевые решения централизованы',
                'Умеренное делегирование',
                'Контроль важных процессов',
                'Четкая иерархия',
                'Предсказуемость'
            ],
            consequences: [
                'Средняя скорость решений',
                'Хорошая координация',
                'Умеренная инициатива',
                'Стабильность процессов',
                'Средняя мотивация'
            ]
        };
    }

    return {
        type: 'Адаптивное управление',
        description: 'Гибкая система управления, адаптирующаяся к конкретным ситуациям и условиям.',
        features: [
            'Гибкое распределение полномочий',
            'Ситуационный подход',
            'Баланс контроля и доверия',
            'Адаптивность к изменениям',
            'Эффективное использование ресурсов'
        ],
        consequences: [
            'Высокая адаптивность',
            'Оптимальная эффективность',
            'Хорошая мотивация',
            'Быстрая реакция на изменения',
            'Сложность управления'
        ]
    };
}

function initDelegationPrinciples() {
    const principlesList = document.getElementById('principlesList');
    if (!principlesList) return;

    const principles = [
        'Четко определять задачи и ожидаемые результаты',
        'Выбирать подходящего исполнителя с необходимыми компетенциями',
        'Предоставлять необходимые полномочия и ресурсы',
        'Устанавливать сроки и критерии успеха',
        'Обеспечивать обратную связь и поддержку',
        'Контролировать выполнение, но не вмешиваться в процесс',
        'Признавать успехи и анализировать ошибки',
        'Постепенно увеличивать сложность делегируемых задач',
        'Не делегировать критически важные решения',
        'Сохранять ответственность за конечный результат'
    ];

    principles.forEach((principle, index) => {
        const item = document.createElement('div');
        item.className = 'principle-item';
        item.innerHTML = `
            <div class="principle-checkbox"></div>
            <div class="principle-text">${principle}</div>
        `;

        item.addEventListener('click', function() {
            this.classList.toggle('completed');
        });

        principlesList.appendChild(item);
    });
}

