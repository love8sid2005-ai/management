/* ============================================
   ИНТЕРАКТИВНАЯ МАТРИЦА МЕТОДОВ
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    initMethodsMatrix();
});

function initMethodsMatrix() {
    const matrixContainer = document.getElementById('methodsMatrix');
    if (!matrixContainer) return;

    // Определение методов по группам и направленности
    const methodsData = {
        economic: {
            strategic: ['Стратегическое планирование', 'Бюджетирование', 'Инвестиционный анализ', 'SWOT-анализ'],
            operational: ['Оперативное планирование', 'Контроль затрат', 'Управление запасами', 'Ценообразование'],
            tactical: ['Тактическое планирование', 'Финансовый контроль', 'Управление рисками', 'Маржинальный анализ']
        },
        organizational: {
            strategic: ['Организационная структура', 'Регламентация процессов', 'Стандартизация', 'Нормирование'],
            operational: ['Должностные инструкции', 'Распоряжения', 'Приказы', 'Контроль исполнения'],
            tactical: ['Организационные изменения', 'Оптимизация процессов', 'Управление проектами', 'Координация']
        },
        social: {
            strategic: ['Корпоративная культура', 'Стратегия развития персонала', 'Социальное планирование', 'Бренд работодателя'],
            operational: ['Мотивация персонала', 'Коммуникации', 'Командообразование', 'Обратная связь'],
            tactical: ['Тренинги', 'Конфликт-менеджмент', 'Психологическое тестирование', 'Адаптация сотрудников']
        }
    };

    // Создание матрицы
    const groups = ['Экономические', 'Организационные', 'Социально-психологические'];
    const directions = ['Стратегические', 'Тактические', 'Оперативные'];
    const groupKeys = ['economic', 'organizational', 'social'];
    const directionKeys = ['strategic', 'tactical', 'operational'];

    // Заголовок для пустой ячейки
    const emptyCell = document.createElement('div');
    emptyCell.className = 'matrix-header';
    emptyCell.textContent = 'Группы / Направленность';
    matrixContainer.appendChild(emptyCell);

    // Заголовки направлений
    directions.forEach(dir => {
        const header = document.createElement('div');
        header.className = 'matrix-header';
        header.textContent = dir;
        matrixContainer.appendChild(header);
    });

    // Создание ячеек
    groups.forEach((group, groupIndex) => {
        const groupHeader = document.createElement('div');
        groupHeader.className = 'matrix-header';
        groupHeader.textContent = group;
        matrixContainer.appendChild(groupHeader);

        directionKeys.forEach((dirKey, dirIndex) => {
            const cell = document.createElement('div');
            cell.className = 'matrix-cell';
            cell.setAttribute('data-group', groupKeys[groupIndex]);
            cell.setAttribute('data-direction', dirKey);

            const methods = methodsData[groupKeys[groupIndex]][dirKey];
            
            cell.innerHTML = `
                <div class="matrix-cell-title">${group}</div>
                <div class="matrix-cell-methods">${methods.slice(0, 2).join(', ')}...</div>
                <div class="matrix-cell-count">${methods.length} методов</div>
            `;

            cell.addEventListener('click', function() {
                showMethodDetails(group, directions[dirIndex], methods, groupKeys[groupIndex], dirKey);
                highlightCell(cell);
            });

            cell.addEventListener('mouseenter', function() {
                this.classList.add('active');
            });

            cell.addEventListener('mouseleave', function() {
                this.classList.remove('active');
            });

            matrixContainer.appendChild(cell);
        });
    });
}

function highlightCell(activeCell) {
    const allCells = document.querySelectorAll('.matrix-cell');
    allCells.forEach(cell => {
        if (cell !== activeCell) {
            cell.classList.remove('active');
        }
    });
}

function showMethodDetails(group, direction, methods, groupKey, directionKey) {
    const modal = document.getElementById('modal-method-detail');
    const title = document.getElementById('methodDetailTitle');
    const body = document.getElementById('methodDetailBody');

    if (!modal || !title || !body) return;

    title.textContent = `${group} методы - ${direction} уровень`;

    // Детальное описание методов
    const methodDescriptions = {
        economic: {
            strategic: {
                'Стратегическое планирование': 'Долгосрочное планирование развития организации на 3-5 лет с учетом внешних и внутренних факторов.',
                'Бюджетирование': 'Процесс планирования и контроля финансовых ресурсов организации на определенный период.',
                'Инвестиционный анализ': 'Оценка эффективности инвестиционных проектов с использованием методов NPV, IRR, ROI.',
                'SWOT-анализ': 'Анализ сильных и слабых сторон организации, возможностей и угроз внешней среды.'
            },
            tactical: {
                'Тактическое планирование': 'Среднесрочное планирование на 1-2 года для реализации стратегических целей.',
                'Финансовый контроль': 'Мониторинг финансовых показателей и отклонений от плана.',
                'Управление рисками': 'Идентификация, оценка и управление финансовыми и операционными рисками.',
                'Маржинальный анализ': 'Анализ соотношения выручки, переменных и постоянных затрат для принятия решений.'
            },
            operational: {
                'Оперативное планирование': 'Краткосрочное планирование на месяц, квартал для текущей деятельности.',
                'Контроль затрат': 'Мониторинг и оптимизация операционных расходов.',
                'Управление запасами': 'Оптимизация уровня запасов для минимизации затрат и обеспечения бесперебойной работы.',
                'Ценообразование': 'Определение цен на продукцию с учетом затрат, конкуренции и спроса.'
            }
        },
        organizational: {
            strategic: {
                'Организационная структура': 'Проектирование и построение структуры организации для эффективного управления.',
                'Регламентация процессов': 'Разработка документов, определяющих порядок выполнения процессов.',
                'Стандартизация': 'Установление единых норм и требований к процессам и результатам.',
                'Нормирование': 'Установление норм времени, выработки, обслуживания для различных операций.'
            },
            tactical: {
                'Организационные изменения': 'Планирование и реализация изменений в структуре и процессах организации.',
                'Оптимизация процессов': 'Улучшение бизнес-процессов для повышения эффективности.',
                'Управление проектами': 'Планирование, организация и контроль выполнения проектов.',
                'Координация': 'Согласование действий различных подразделений для достижения общих целей.'
            },
            operational: {
                'Должностные инструкции': 'Документы, определяющие обязанности, права и ответственность сотрудников.',
                'Распоряжения': 'Указания руководителя по конкретным вопросам деятельности.',
                'Приказы': 'Обязательные для исполнения документы по организационным вопросам.',
                'Контроль исполнения': 'Проверка выполнения распоряжений и приказов.'
            }
        },
        social: {
            strategic: {
                'Корпоративная культура': 'Система ценностей, норм и традиций, определяющих поведение сотрудников.',
                'Стратегия развития персонала': 'Долгосрочное планирование развития человеческих ресурсов.',
                'Социальное планирование': 'Планирование социальных программ и мероприятий для сотрудников.',
                'Бренд работодателя': 'Формирование привлекательного образа организации как работодателя.'
            },
            tactical: {
                'Тренинги': 'Обучение сотрудников навыкам и компетенциям, необходимым для работы.',
                'Конфликт-менеджмент': 'Управление конфликтами в организации для их конструктивного разрешения.',
                'Психологическое тестирование': 'Оценка личностных качеств и способностей сотрудников.',
                'Адаптация сотрудников': 'Процесс введения новых сотрудников в организацию и их должности.'
            },
            operational: {
                'Мотивация персонала': 'Стимулирование сотрудников к достижению целей организации.',
                'Коммуникации': 'Организация информационного обмена между сотрудниками и подразделениями.',
                'Командообразование': 'Формирование эффективных команд для решения задач.',
                'Обратная связь': 'Регулярное информирование сотрудников о результатах их работы.'
            }
        }
    };

    body.innerHTML = '<ul class="method-detail-list">';
    
    methods.forEach(method => {
        const description = methodDescriptions[groupKey]?.[directionKey]?.[method] || 'Метод управления для достижения целей организации.';
        
        const item = document.createElement('li');
        item.className = 'method-detail-item';
        item.innerHTML = `
            <h4>${method}</h4>
            <p>${description}</p>
        `;
        body.querySelector('.method-detail-list').appendChild(item);
    });

    body.innerHTML += '</ul>';

    // Открываем модальное окно
    if (window.ModalManager) {
        window.ModalManager.open(modal);
    } else {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

