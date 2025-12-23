/* ============================================
   ХРОНОЛОГИЧЕСКАЯ ЛЕНТА С АНИМАЦИЕЙ
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    initTimeline();
});

function initTimeline() {
    const timelineContainer = document.getElementById('timelineContainer');
    if (!timelineContainer) return;

    const timelineEvents = [
        {
            year: '1880',
            title: 'Начало научного менеджмента',
            description: 'Фредерик Тейлор начинает исследования по научной организации труда. Разработка принципов нормирования и стандартизации производственных процессов.',
            image: 'https://source.unsplash.com/400x200/?vintage,industry,1900'
        },
        {
            year: '1911',
            title: 'Публикация "Принципов научного управления"',
            description: 'Тейлор публикует фундаментальный труд, заложивший основы научного подхода к управлению. Введение дифференциальной системы оплаты труда.',
            image: 'https://source.unsplash.com/400x200/?book,vintage,abstract'
        },
        {
            year: '1916',
            title: 'Административная школа Файоля',
            description: 'Анри Файоль формулирует 14 принципов управления и определяет пять основных функций менеджмента: планирование, организация, распорядительство, координация, контроль.',
            image: 'https://source.unsplash.com/400x200/?portrait,abstract,man,vintage,1920'
        },
        {
            year: '1927',
            title: 'Эксперименты Хоторна',
            description: 'Элтон Мэйо проводит знаменитые эксперименты, показавшие важность социальных факторов и человеческих отношений в повышении производительности труда.',
            image: 'https://source.unsplash.com/400x200/?experiment,people,abstract,1930'
        },
        {
            year: '1943',
            title: 'Иерархия потребностей Маслоу',
            description: 'Абрахам Маслоу публикует теорию мотивации, основанную на иерархии человеческих потребностей. Влияние на понимание мотивации сотрудников.',
            image: 'https://source.unsplash.com/400x200/?pyramid,abstract,psychology'
        },
        {
            year: '1960',
            title: 'Развитие системного подхода',
            description: 'Организации начинают рассматриваться как открытые системы, взаимодействующие со средой. Развитие теории систем в менеджменте.',
            image: 'https://source.unsplash.com/400x200/?system,network,abstract,1960'
        },
        {
            year: '1980',
            title: 'Стратегический менеджмент',
            description: 'Майкл Портер публикует работы по конкурентной стратегии. Развитие концепций конкурентных преимуществ и стратегического планирования.',
            image: 'https://source.unsplash.com/400x200/?strategy,business,abstract,1980'
        },
        {
            year: '1990',
            title: 'Реинжиниринг бизнес-процессов',
            description: 'Майкл Хаммер и Джеймс Чампи вводят концепцию реинжиниринга. Радикальное переосмысление бизнес-процессов для повышения эффективности.',
            image: 'https://source.unsplash.com/400x200/?process,innovation,abstract,1990'
        },
        {
            year: '2000',
            title: 'Цифровая трансформация',
            description: 'Интеграция информационных технологий в управление. Развитие электронного бизнеса, автоматизация процессов, управление знаниями.',
            image: 'https://source.unsplash.com/400x200/?digital,technology,abstract,2000'
        },
        {
            year: '2010',
            title: 'Agile и бережливое управление',
            description: 'Распространение гибких методологий управления проектами. Lean-менеджмент, Scrum, Kanban. Фокус на клиенте и быстрой адаптации.',
            image: 'https://source.unsplash.com/400x200/?agile,modern,business,abstract'
        }
    ];

    // Создаем линию таймлайна
    const timelineLine = document.createElement('div');
    timelineLine.className = 'timeline-line';
    timelineContainer.appendChild(timelineLine);

    // Создаем события
    timelineEvents.forEach((event, index) => {
        const item = createTimelineItem(event, index);
        timelineContainer.appendChild(item);
    });

    // Наблюдатель за видимостью элементов
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    });

    // Наблюдаем за всеми элементами таймлайна
    const timelineItems = timelineContainer.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => observer.observe(item));
}

function createTimelineItem(event, index) {
    const item = document.createElement('div');
    item.className = 'timeline-item';
    item.style.animationDelay = `${index * 0.1}s`;
    
    item.innerHTML = `
        <div class="timeline-dot"></div>
        <div class="timeline-content">
            <img src="${event.image}" alt="${event.title}" class="timeline-image">
            <div class="timeline-year">${event.year}</div>
            <div class="timeline-title">${event.title}</div>
            <div class="timeline-description">${event.description}</div>
        </div>
    `;

    return item;
}

