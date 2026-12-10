document.addEventListener("DOMContentLoaded", function () {
    var cabecalho = document.getElementById("cabecalho");
    var botaoMenu = document.getElementById("botao-menu");
    var menu = document.getElementById("menu-principal");
    var botaoTopo = document.getElementById("botao-topo");

    // Menu móvel
    if (botaoMenu && menu && cabecalho) {
        botaoMenu.addEventListener("click", function () {
            var aberto = menu.classList.toggle("aberto");
            cabecalho.classList.toggle("menu-aberto", aberto);
            botaoMenu.setAttribute("aria-expanded", aberto ? "true" : "false");
        });

        menu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                menu.classList.remove("aberto");
                cabecalho.classList.remove("menu-aberto");
                botaoMenu.setAttribute("aria-expanded", "false");
            });
        });
    }

    // Fundo do cabeçalho e botão de topo
    function aoRolar() {
        var y = window.scrollY;
        if (cabecalho) cabecalho.classList.toggle("com-fundo", y > 40);
        if (botaoTopo) botaoTopo.classList.toggle("visivel", y > 500);
    }
    window.addEventListener("scroll", aoRolar, { passive: true });
    aoRolar();

    // Navegação ativa por secções (só na página inicial)
    var seccoes = document.querySelectorAll("main section[id]");
    var linksMenu = document.querySelectorAll('.menu-principal a[href^="#"], .navegacao-lateral a[href^="#"]');

    if (seccoes.length && linksMenu.length && "IntersectionObserver" in window) {
        var observador = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    var id = entrada.target.id;
                    linksMenu.forEach(function (link) {
                        link.classList.toggle("ativo", link.getAttribute("href") === "#" + id);
                    });
                }
            });
        }, { rootMargin: "-40% 0px -50% 0px" });

        seccoes.forEach(function (s) { observador.observe(s); });
    }
});