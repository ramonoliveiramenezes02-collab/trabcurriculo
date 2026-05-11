// alterar tema
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;

themeBtn.addEventListener('click', () => {
    if (body.classList.contains('light-theme')) {
        body.classList.replace('light-theme', 'dark-theme');
    } else {
        body.classList.replace('dark-theme', 'light-theme');
    }
});

// envio de formulario
const form = document.getElementById('contact-form');
const successArea = document.getElementById('success-area');

form.addEventListener('submit', (event) => {
    event.preventDefault(); 
    
    form.style.display = 'none'; 
    successArea.style.display = 'block'; 
});