// Form Validation
document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const error = document.getElementById('error');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        error.textContent = 'Invalid email';
        error.style.display = 'block';
    } else {
        error.style.display = 'none';
        alert('Form submitted!');
    }
});

// To-Do List
function addTask() {
    const input = document.getElementById('taskInput');
    const task = input.value.trim();
    if (task) {
        const li = document.createElement('li');
        li.textContent = task;
        document.getElementById('taskList').appendChild(li);
        input.value = '';
    }
}