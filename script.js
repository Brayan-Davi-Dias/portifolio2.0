/* =========================================
   1. MENU MOBILE (ABRIR / FECHAR)
   ========================================= */
const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#nav-menu");

// Abre ou fecha o menu ao clicar no ícone
hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

// Fecha o menu automaticamente quando clica num link (Melhora a UX)
document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
    navMenu.classList.remove("active");
}));

/* =========================================
   2. ANIMAÇÃO AO ROLAR (FADE IN)
   ========================================= */
const observerIntersection = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
});

// Seleciona todos os elementos que têm a classe 'fade-in' no HTML
const hiddenElements = document.querySelectorAll('.fade-in');
// Manda o observador vigiar cada um deles
hiddenElements.forEach((el) => observerIntersection.observe(el));

/* =========================================
   3. SCROLL SUAVE (LINKS INTERNOS)
   ========================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            // Compensa a altura do header fixo (80px)
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    });
});