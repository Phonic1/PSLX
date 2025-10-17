// Handle login forms
document.getElementById('student-login').addEventListener('submit', function(e) {
    e.preventDefault();
    // Simulate login - in a real app, validate credentials
    alert('Logged in as Student! Redirecting to lessons...');
    window.location.href = 'lessons.html';
});

document.getElementById('teacher-login').addEventListener('submit', function(e) {
    e.preventDefault();
    // Simulate login - in a real app, validate credentials
    alert('Logged in as Teacher! Redirecting to teacher dashboard...');
    window.location.href = 'teacher.html';
});
