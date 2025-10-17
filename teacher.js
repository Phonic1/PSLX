// Handle class creation
document.getElementById('class-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const className = document.getElementById('class-name').value.trim();
    const yearGroup = document.getElementById('year-group').value;
    let students = [];

    // Get manual students
    const studentInputs = document.querySelectorAll('.student-input');
    studentInputs.forEach(input => {
        const first = input.querySelector('.first-name').value.trim();
        const last = input.querySelector('.last-name').value.trim();
        const yearLevel = input.querySelector('.year-level').value;
        if (first && last) {
            students.push({ first, last, yearLevel, lessonsEnabled: true });
        }
    });

    if (students.length === 0) {
        alert('Please add at least one student manually.');
        return;
    }
    saveClass(className, yearGroup, students);
});

// Handle CSV upload
document.getElementById('upload-csv').addEventListener('click', function() {
    const className = document.getElementById('class-name').value.trim();
    const yearGroup = document.getElementById('year-group').value;
    if (!className || !yearGroup) {
        alert('Please enter a class name and select a year group first.');
        return;
    }
    const csvFile = document.getElementById('csv-file').files[0];
    if (!csvFile) {
        alert('Please select a CSV file.');
        return;
    }
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const csv = e.target.result;
            const lines = csv.split('\n');
            const students = [];
            lines.forEach(line => {
                const parts = line.split(',');
                const first = parts[0]?.trim();
                const last = parts[1]?.trim();
                const yearLevel = parts[2]?.trim() || yearGroup;
                if (first && last) {
                    students.push({ first, last, yearLevel, lessonsEnabled: true });
                }
            });
            if (students.length === 0) {
                alert('No valid students found in CSV. Please check the format: First Name,Last Name,Year Level');
                return;
            }
            saveClass(className, yearGroup, students);
        } catch (error) {
            alert('Error reading CSV file: ' + error.message);
        }
    };
    reader.onerror = function() {
        alert('Error reading the file.');
    };
    reader.readAsText(csvFile);
});

function saveClass(className, yearGroup, students) {
    const classes = JSON.parse(localStorage.getItem('teacherClasses') || '[]');
    classes.push({ className, yearGroup, students });
    localStorage.setItem('teacherClasses', JSON.stringify(classes));
    alert('Class created successfully!');
    displayClasses();
    // Redirect to the lessons page for the year group
    window.location.href = `${yearGroup.toLowerCase().replace(/ /g, '')}.html`;
}

// Add student button
document.getElementById('add-student').addEventListener('click', function() {
    const container = document.getElementById('students-container');
    const newInput = container.querySelector('.student-input').cloneNode(true);
    newInput.querySelector('.first-name').value = '';
    newInput.querySelector('.last-name').value = '';
    newInput.querySelector('.year-level').value = 'Foundation'; // reset to default
    container.appendChild(newInput);
});

// Display classes
function displayClasses() {
    const classes = JSON.parse(localStorage.getItem('teacherClasses') || '[]');
    const display = document.getElementById('classes-display');
    display.innerHTML = '';
    classes.forEach((cls, classIndex) => {
        const classDiv = document.createElement('div');
        classDiv.className = 'class-item';
        classDiv.innerHTML = `<h3>${cls.className || `Class ${classIndex + 1}`}: ${cls.yearGroup}</h3><a href="class.html?class=${classIndex}">View/Edit Class</a>`;
        
        const table = document.createElement('table');
        table.innerHTML = `
            <thead>
                <tr>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Year Level</th>
                </tr>
            </thead>
            <tbody>
                ${cls.students.map((student, studentIndex) => `
                    <tr>
                        <td>${student.first}</td>
                        <td>${student.last}</td>
                        <td>
                            <select class="edit-year-level" data-class="${classIndex}" data-student="${studentIndex}">
                                <option value="Foundation" ${student.yearLevel === 'Foundation' ? 'selected' : ''}>Foundation</option>
                                <option value="Levels 1-2" ${student.yearLevel === 'Levels 1-2' ? 'selected' : ''}>Levels 1-2</option>
                                <option value="Levels 3-4" ${student.yearLevel === 'Levels 3-4' ? 'selected' : ''}>Levels 3-4</option>
                                <option value="Levels 5-6" ${student.yearLevel === 'Levels 5-6' ? 'selected' : ''}>Levels 5-6</option>
                                <option value="Levels 7-8" ${student.yearLevel === 'Levels 7-8' ? 'selected' : ''}>Levels 7-8</option>
                                <option value="Levels 9-10" ${student.yearLevel === 'Levels 9-10' ? 'selected' : ''}>Levels 9-10</option>
                            </select>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        `;
        classDiv.appendChild(table);
        
        const saveButton = document.createElement('button');
        saveButton.textContent = 'Save Changes';
        saveButton.addEventListener('click', () => saveChanges(classIndex));
        classDiv.appendChild(saveButton);
        
        display.appendChild(classDiv);
    });
}

function saveChanges(classIndex) {
    const classes = JSON.parse(localStorage.getItem('teacherClasses') || '[]');
    const selects = document.querySelectorAll(`.edit-year-level[data-class="${classIndex}"]`);
    selects.forEach((select, studentIndex) => {
        classes[classIndex].students[studentIndex].yearLevel = select.value;
    });
    localStorage.setItem('teacherClasses', JSON.stringify(classes));
    alert('Changes saved!');
    displayClasses();
}

// Load classes on page load
displayClasses();

// Reset classes button
document.getElementById('reset-classes').addEventListener('click', function() {
    if (confirm('Are you sure you want to reset all data? This will delete all saved information.')) {
        localStorage.clear();
        displayClasses();
        alert('All data has been reset.');
    }
});
