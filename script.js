/* =========================================
   1. MENU MOBILE (ABRIR / FECHAR)
   ========================================= */
const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#nav-menu");

if (hamburger && navMenu) {
    // Abre ou fecha o menu ao clicar no ícone
    hamburger.addEventListener("click", () => {
        const aberto = navMenu.classList.toggle("active");
        hamburger.setAttribute("aria-expanded", String(aberto));
    });

    // Fecha o menu quando clica num link ou no botão de contato
    document.querySelectorAll(".nav-link, .nav-cta a").forEach((el) =>
        el.addEventListener("click", () => {
            navMenu.classList.remove("active");
            hamburger.setAttribute("aria-expanded", "false");
        })
    );

    // Fecha o menu com a tecla Escape
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            navMenu.classList.remove("active");
            hamburger.setAttribute("aria-expanded", "false");
        }
    });
}

/* =========================================
   2. ANIMAÇÃO AO ROLAR (FADE IN)
   ========================================= */
const observerIntersection = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observerIntersection.unobserve(entry.target);
        }
    });
});

// Seleciona todos os elementos que têm a classe 'fade-in' no HTML
const hiddenElements = document.querySelectorAll(".fade-in");
// Manda o observador vigiar cada um deles
hiddenElements.forEach((el) => observerIntersection.observe(el));

/* =========================================
   3. SCROLL SUAVE (LINKS INTERNOS)
   ========================================= */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        // "#" sozinho volta ao topo
        if (targetId === "#") {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            e.preventDefault();
            // Compensa a altura do header fixo (80px)
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth",
            });
        }
    });
});

/* =========================================
   4. ANO ATUAL NO RODAPÉ
   ========================================= */
const anoAtual = document.querySelector("#ano-atual");
if (anoAtual) {
    anoAtual.textContent = String(new Date().getFullYear());
}
