// Get class index from URL
const urlParams = new URLSearchParams(window.location.search);
const classIndex = parseInt(urlParams.get('class'));

if (classIndex === null || isNaN(classIndex)) {
    document.getElementById('class-display').innerHTML = '<p>Invalid class selected.</p>';
} else {
    loadClass(classIndex);
}

function loadClass(index) {
    const classes = JSON.parse(localStorage.getItem('teacherClasses') || '[]');
    const cls = classes[index];
    if (!cls) {
        document.getElementById('class-display').innerHTML = '<p>Class not found.</p>';
        return;
    }

    const display = document.getElementById('class-display');
    display.innerHTML = `<h2>${cls.className || `Class ${index + 1}`}: ${cls.yearGroup}</h2>`;
    
    // Update page title
    document.title = `${cls.className || `Class ${index + 1}`} - PSC Learning Site`;
    
    // Class summary
    const summary = document.createElement('p');
    summary.textContent = `Total Students: ${cls.students.length}`;
    display.appendChild(summary);
    
    // Year level distribution
    const levelCounts = {};
    cls.students.forEach(s => {
        levelCounts[s.yearLevel] = (levelCounts[s.yearLevel] || 0) + 1;
    });
    const distribution = document.createElement('p');
    distribution.textContent = 'Year Level Distribution: ' + Object.entries(levelCounts).map(([level, count]) => `${level}: ${count}`).join(', ');
    display.appendChild(distribution);
    
    // View lessons link
    const lessonsLink = document.createElement('a');
    lessonsLink.href = `${cls.yearGroup.toLowerCase().replace(/ /g, '')}.html`;
    lessonsLink.textContent = `View Lessons for ${cls.yearGroup}`;
    display.appendChild(lessonsLink);
    display.appendChild(document.createElement('br'));
    display.appendChild(document.createElement('br'));
    
    const table = document.createElement('table');
    table.style.fontSize = '200%';
    table.innerHTML = `
        <thead>
            <tr>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Year Level</th>
                <th>Lessons Enabled</th>
            </tr>
        </thead>
        <tbody>
            ${cls.students.map((student, studentIndex) => `
                <tr>
                    <td>${student.first}</td>
                    <td>${student.last}</td>
                    <td>
                        <select class="edit-year-level" data-student="${studentIndex}">
                            <option value="Foundation" ${student.yearLevel === 'Foundation' ? 'selected' : ''}>Foundation</option>
                            <option value="Levels 1-2" ${student.yearLevel === 'Levels 1-2' ? 'selected' : ''}>Levels 1-2</option>
                            <option value="Levels 3-4" ${student.yearLevel === 'Levels 3-4' ? 'selected' : ''}>Levels 3-4</option>
                            <option value="Levels 5-6" ${student.yearLevel === 'Levels 5-6' ? 'selected' : ''}>Levels 5-6</option>
                            <option value="Levels 7-8" ${student.yearLevel === 'Levels 7-8' ? 'selected' : ''}>Levels 7-8</option>
                            <option value="Levels 9-10" ${student.yearLevel === 'Levels 9-10' ? 'selected' : ''}>Levels 9-10</option>
                        </select>
                    </td>
                    <td>
                        <input type="checkbox" class="lessons-enabled" data-student="${studentIndex}" ${student.lessonsEnabled !== false ? 'checked' : ''}>
                    </td>
                </tr>
            `).join('')}
        </tbody>
    `;
    display.appendChild(table);
    
    const saveButton = document.createElement('button');
    saveButton.textContent = 'Save Changes';
    saveButton.addEventListener('click', () => saveChanges(index));
    display.appendChild(saveButton);
}

function saveChanges(classIndex) {
    const classes = JSON.parse(localStorage.getItem('teacherClasses') || '[]');
    const selects = document.querySelectorAll('.edit-year-level');
    selects.forEach((select) => {
        const studentIndex = parseInt(select.getAttribute('data-student'));
        classes[classIndex].students[studentIndex].yearLevel = select.value;
    });
    const checkboxes = document.querySelectorAll('.lessons-enabled');
    checkboxes.forEach((checkbox) => {
        const studentIndex = parseInt(checkbox.getAttribute('data-student'));
        classes[classIndex].students[studentIndex].lessonsEnabled = checkbox.checked;
    });
    localStorage.setItem('teacherClasses', JSON.stringify(classes));
    alert('Changes saved!');
    loadClass(classIndex);
}
