// Toggle the existing Bootstrap 4 collapse classes without external dependencies.
const toggle = document.querySelector('.navbar-toggler');
const navigation = document.getElementById('navigation');
if (toggle && navigation) {
    toggle.addEventListener('click', () => {
        const expanded = navigation.classList.toggle('show');
        toggle.setAttribute('aria-expanded', String(expanded));
    });
}
