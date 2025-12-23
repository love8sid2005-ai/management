/* ============================================
   ИНТЕРАКТИВНЫЙ ОПРЕДЕЛИТЕЛЬ ОПФ
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    initDeterminator();
    initOPFTabs();
});

function initOPFTabs() {
    const tabs = document.querySelectorAll('.opf-tab');
    const contents = document.querySelectorAll('.opf-tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');

            // Убираем активный класс со всех вкладок и контента
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));

            // Активируем выбранную вкладку и контент
            this.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

function initDeterminator() {
    const startButton = document.getElementById('startDeterminator');
    const resetButton = document.getElementById('resetDeterminator');
    const questionStep = document.getElementById('questionStep');
    const resultDiv = document.getElementById('determinatorResult');
    
    if (!startButton || !questionStep) return;

    const questions = [
        {
            question: 'Какова основная цель вашей деятельности?',
            options: [
                { value: 'profit', text: 'Извлечение прибыли (коммерческая деятельность)' },
                { value: 'nonprofit', text: 'Общественно полезная деятельность (некоммерческая)' }
            ]
        },
        {
            question: 'Сколько учредителей планируется?',
            options: [
                { value: 'one', text: 'Один учредитель' },
                { value: 'few', text: 'Несколько учредителей (2-10)' },
                { value: 'many', text: 'Много учредителей (более 10) или планируется привлечение инвестиций' }
            ],
            condition: (answers) => answers[0] === 'profit'
        },
        {
            question: 'Какой уровень ответственности вы готовы принять?',
            options: [
                { value: 'limited', text: 'Ограниченная ответственность (в пределах вклада)' },
                { value: 'full', text: 'Полная ответственность (всем имуществом)' }
            ],
            condition: (answers) => answers[0] === 'profit'
        },
        {
            question: 'Какой размер уставного капитала вы готовы внести?',
            options: [
                { value: 'minimal', text: 'Минимальный (до 100 000 руб.)' },
                { value: 'medium', text: 'Средний (100 000 - 1 000 000 руб.)' },
                { value: 'large', text: 'Крупный (более 1 000 000 руб.)' }
            ],
            condition: (answers) => answers[0] === 'profit' && answers[1] !== 'one'
        }
    ];

    let currentQuestion = 0;
    let answers = [];

    startButton.addEventListener('click', function() {
        currentQuestion = 0;
        answers = [];
        startButton.style.display = 'none';
        resetButton.style.display = 'inline-block';
        resultDiv.style.display = 'none';
        showQuestion(0);
    });

    resetButton.addEventListener('click', function() {
        currentQuestion = 0;
        answers = [];
        resultDiv.style.display = 'none';
        showQuestion(0);
    });

    function showQuestion(index) {
        // Фильтруем вопросы по условиям
        const availableQuestions = questions.filter((q, i) => {
            if (i === 0) return true;
            if (!q.condition) return true;
            return q.condition(answers);
        });

        if (index >= availableQuestions.length) {
            showResult();
            return;
        }

        const question = availableQuestions[index];
        const actualIndex = questions.indexOf(question);

        questionStep.innerHTML = `
            <div class="question-title">${question.question}</div>
            <div class="question-options">
                ${question.options.map((option, optIndex) => `
                    <div class="question-option">
                        <input type="radio" name="question-${actualIndex}" id="option-${actualIndex}-${optIndex}" value="${option.value}">
                        <label for="option-${actualIndex}-${optIndex}">${option.text}</label>
                    </div>
                `).join('')}
            </div>
            <div class="question-progress">Вопрос ${index + 1} из ${availableQuestions.length}</div>
        `;

        // Обработчики для радиокнопок
        const radioButtons = questionStep.querySelectorAll('input[type="radio"]');
        radioButtons.forEach(radio => {
            radio.addEventListener('change', function() {
                setTimeout(() => {
                    answers[actualIndex] = this.value;
                    currentQuestion = index + 1;
                    showQuestion(currentQuestion);
                }, 300);
            });
        });
    }

    function showResult() {
        const result = determineOPF(answers);
        
        questionStep.style.display = 'none';
        resultDiv.style.display = 'block';
        
        resultDiv.innerHTML = `
            <div class="result-title">Рекомендуемая форма: ${result.name}</div>
            <div class="result-description">${result.description}</div>
            <div class="result-features">
                <h4>Характеристики:</h4>
                <ul>
                    ${result.features.map(f => `<li>${f}</li>`).join('')}
                </ul>
            </div>
            <button class="btn" data-modal="modal-comparison">Сравнить все формы</button>
        `;

        // Инициализация модального окна для кнопки сравнения
        const compareButton = resultDiv.querySelector('[data-modal]');
        if (compareButton) {
            compareButton.addEventListener('click', function() {
                const modalId = this.getAttribute('data-modal');
                const modal = document.getElementById(modalId);
                if (modal && window.ModalManager) {
                    window.ModalManager.open(modal);
                }
            });
        }
    }

    function determineOPF(answers) {
        // Логика определения ОПФ на основе ответов
        if (answers[0] === 'nonprofit') {
            return {
                name: 'Некоммерческая организация',
                description: 'Для вашей деятельности подходит некоммерческая организационно-правовая форма. Вы можете выбрать фонд, ассоциацию или другую форму НКО в зависимости от конкретных целей.',
                features: [
                    'Льготное налогообложение',
                    'Прибыль не распределяется между участниками',
                    'Ограничения на коммерческую деятельность',
                    'Общественно полезные цели'
                ]
            };
        }

        if (answers[0] === 'profit') {
            if (answers[1] === 'one') {
                if (answers[2] === 'full') {
                    return {
                        name: 'Индивидуальный предприниматель (ИП)',
                        description: 'ИП — оптимальный выбор для ведения бизнеса одним лицом с полной ответственностью. Простая регистрация и упрощенное налогообложение.',
                        features: [
                            'Простая регистрация',
                            'Упрощенное налогообложение',
                            'Полная ответственность всем имуществом',
                            'Свобода в распоряжении доходами'
                        ]
                    };
                } else {
                    return {
                        name: 'Общество с ограниченной ответственностью (ООО)',
                        description: 'ООО с одним учредителем — хороший выбор для ограничения ответственности при ведении бизнеса одним лицом.',
                        features: [
                            'Ограниченная ответственность',
                            'Минимальный уставный капитал: 10 000 руб.',
                            'Простота управления',
                            'Возможность расширения'
                        ]
                    };
                }
            }

            if (answers[1] === 'few') {
                if (answers[3] === 'minimal' || answers[3] === 'medium') {
                    return {
                        name: 'Общество с ограниченной ответственностью (ООО)',
                        description: 'ООО — наиболее популярная форма для малого и среднего бизнеса с несколькими учредителями.',
                        features: [
                            'Ограниченная ответственность учредителей',
                            'Гибкость в распределении долей',
                            'Простота регистрации и управления',
                            'Возможность выхода участника'
                        ]
                    };
                } else {
                    return {
                        name: 'Акционерное общество (АО)',
                        description: 'АО подходит для бизнеса с крупным уставным капиталом и возможностью привлечения инвестиций.',
                        features: [
                            'Возможность привлечения инвестиций',
                            'Ограниченная ответственность акционеров',
                            'Ликвидность акций',
                            'Профессиональное управление'
                        ]
                    };
                }
            }

            if (answers[1] === 'many') {
                return {
                    name: 'Акционерное общество (АО)',
                    description: 'АО — оптимальный выбор для крупного бизнеса с множеством акционеров и необходимостью привлечения инвестиций.',
                    features: [
                        'Неограниченное количество акционеров',
                        'Возможность публичного размещения акций (ПАО)',
                        'Привлечение крупных инвестиций',
                        'Профессиональная структура управления'
                    ]
                };
            }
        }

        // Значение по умолчанию
        return {
            name: 'Общество с ограниченной ответственностью (ООО)',
            description: 'ООО — универсальная форма для большинства видов бизнеса.',
            features: [
                'Ограниченная ответственность',
                'Гибкость управления',
                'Простота регистрации',
                'Широкие возможности для развития'
            ]
        };
    }
}

