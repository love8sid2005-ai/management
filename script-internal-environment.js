/* ============================================
   ГЕНЕРАТОР ОРГАНИЗАЦИОННОЙ СТРУКТУРЫ
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    initStructureGenerator();
});

function initStructureGenerator() {
    const generateButton = document.getElementById('generateStructure');
    const structureDisplay = document.getElementById('structureDisplay');
    const structureTypeSelect = document.getElementById('structureType');
    const levelsCountInput = document.getElementById('levelsCount');
    const orgNameInput = document.getElementById('orgName');

    if (!generateButton || !structureDisplay) return;

    generateButton.addEventListener('click', function() {
        const structureType = structureTypeSelect.value;
        const levelsCount = parseInt(levelsCountInput.value);
        const orgName = orgNameInput.value || 'Организация';

        generateStructure(structureType, levelsCount, orgName);
    });
}

function generateStructure(type, levels, orgName) {
    const structureDisplay = document.getElementById('structureDisplay');
    if (!structureDisplay) return;

    // Очистка предыдущей структуры
    structureDisplay.innerHTML = '';

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'structure-svg');
    svg.setAttribute('viewBox', '0 0 800 600');

    const structures = {
        linear: generateLinearStructure,
        functional: generateFunctionalStructure,
        divisional: generateDivisionalStructure,
        matrix: generateMatrixStructure
    };

    const generator = structures[type] || structures.linear;
    generator(svg, levels, orgName);

    structureDisplay.appendChild(svg);
}

function generateLinearStructure(svg, levels, orgName) {
    const nodeWidth = 150;
    const nodeHeight = 60;
    const spacing = 200;
    const startY = 50;
    const centerX = 400;

    // Генерация узлов
    for (let i = 0; i < levels; i++) {
        const y = startY + i * spacing;
        const nodeCount = Math.max(1, Math.floor(levels - i));
        
        // Центральный узел для каждого уровня
        if (i === 0) {
            createNode(svg, centerX, y, nodeWidth, nodeHeight, orgName, true);
        } else {
            const nodesPerLevel = Math.min(3, nodeCount);
            const totalWidth = (nodesPerLevel - 1) * (nodeWidth + 20);
            const startX = centerX - totalWidth / 2;

            for (let j = 0; j < nodesPerLevel; j++) {
                const x = startX + j * (nodeWidth + 20);
                const label = `Подразделение ${i}-${j + 1}`;
                createNode(svg, x, y, nodeWidth, nodeHeight, label, false);
                
                // Соединение с верхним уровнем
                if (i > 0) {
                    const parentX = centerX;
                    const parentY = startY + (i - 1) * spacing;
                    createConnection(svg, parentX, parentY + nodeHeight / 2, x, y - nodeHeight / 2);
                }
            }
        }
    }
}

function generateFunctionalStructure(svg, levels, orgName) {
    const nodeWidth = 140;
    const nodeHeight = 50;
    const spacing = 150;
    const startY = 50;
    const centerX = 400;

    // Верхний уровень - руководство
    createNode(svg, centerX, startY, nodeWidth, nodeHeight, orgName, true);

    // Функциональные отделы
    const functions = ['Производство', 'Маркетинг', 'Финансы', 'HR'];
    const functionCount = Math.min(functions.length, 4);
    const totalWidth = (functionCount - 1) * (nodeWidth + 30);
    const startX = centerX - totalWidth / 2;

    functions.slice(0, functionCount).forEach((func, index) => {
        const x = startX + index * (nodeWidth + 30);
        const y = startY + spacing;
        createNode(svg, x, y, nodeWidth, nodeHeight, func, false);
        createConnection(svg, centerX, startY + nodeHeight / 2, x, y - nodeHeight / 2);
    });
}

function generateDivisionalStructure(svg, levels, orgName) {
    const nodeWidth = 130;
    const nodeHeight = 50;
    const spacing = 120;
    const startY = 50;
    const centerX = 400;

    // Центральное руководство
    createNode(svg, centerX, startY, nodeWidth, nodeHeight, orgName, true);

    // Дивизионы
    const divisions = ['Дивизион А', 'Дивизион Б', 'Дивизион В'];
    const divCount = Math.min(divisions.length, 3);
    const totalWidth = (divCount - 1) * (nodeWidth + 40);
    const startX = centerX - totalWidth / 2;

    divisions.slice(0, divCount).forEach((div, index) => {
        const x = startX + index * (nodeWidth + 40);
        const y = startY + spacing;
        createNode(svg, x, y, nodeWidth, nodeHeight, div, false);
        createConnection(svg, centerX, startY + nodeHeight / 2, x, y - nodeHeight / 2);
    });
}

function generateMatrixStructure(svg, levels, orgName) {
    const nodeWidth = 120;
    const nodeHeight = 45;
    const spacing = 100;
    const startY = 50;
    const centerX = 400;

    // Руководство
    createNode(svg, centerX, startY, nodeWidth, nodeHeight, orgName, true);

    // Функциональные отделы (горизонтально)
    const functions = ['Производство', 'Маркетинг', 'Финансы'];
    const funcCount = Math.min(functions.length, 3);
    const funcSpacing = 150;
    const funcStartX = centerX - (funcCount - 1) * funcSpacing / 2;

    functions.slice(0, funcCount).forEach((func, index) => {
        const x = funcStartX + index * funcSpacing;
        const y = startY + spacing;
        createNode(svg, x, y, nodeWidth, nodeHeight, func, false);
        createConnection(svg, centerX, startY + nodeHeight / 2, x, y - nodeHeight / 2);
    });

    // Проекты (вертикально)
    const projects = ['Проект 1', 'Проект 2'];
    const projCount = Math.min(projects.length, 2);
    const projStartY = startY + spacing * 2;
    const projSpacing = 200;
    const projStartX = centerX - (projCount - 1) * projSpacing / 2;

    projects.slice(0, projCount).forEach((proj, index) => {
        const x = projStartX + index * projSpacing;
        const y = projStartY;
        createNode(svg, x, y, nodeWidth, nodeHeight, proj, false);
        
        // Соединения с функциональными отделами
        functions.slice(0, funcCount).forEach((func, funcIndex) => {
            const funcX = funcStartX + funcIndex * funcSpacing;
            createConnection(svg, funcX, startY + spacing + nodeHeight / 2, x, y - nodeHeight / 2);
        });
    });
}

function createNode(svg, x, y, width, height, label, isTopLevel) {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'structure-node');
    if (isTopLevel) {
        g.setAttribute('class', 'structure-node top-level');
    }

    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', x - width / 2);
    rect.setAttribute('y', y - height / 2);
    rect.setAttribute('width', width);
    rect.setAttribute('height', height);
    g.appendChild(rect);

    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', x);
    text.setAttribute('y', y);
    text.textContent = label;
    g.appendChild(text);

    svg.appendChild(g);
}

function createConnection(svg, x1, y1, x2, y2) {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', x1);
    line.setAttribute('y1', y1);
    line.setAttribute('x2', x2);
    line.setAttribute('y2', y2);
    line.setAttribute('class', 'structure-connection');
    svg.appendChild(line);
}

