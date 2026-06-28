/* ==========================================================================
   Pizzaria do Bigode — Comportamentos do site
   Sem dependências externas; cada bloco verifica se o elemento existe
   antes de rodar, para funcionar igual em todas as páginas.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- Menu mobile ---------- */
  var botaoMenu = document.querySelector(".botao-menu");
  var navPrincipal = document.querySelector(".nav-principal");
  var fundoMenu = document.querySelector(".fundo-menu");

  function fecharMenu() {
    if (!botaoMenu) return;
    botaoMenu.setAttribute("aria-expanded", "false");
    navPrincipal.setAttribute("data-aberto", "false");
    if (fundoMenu) fundoMenu.setAttribute("data-aberto", "false");
    document.body.style.overflow = "";
  }

  if (botaoMenu && navPrincipal) {
    botaoMenu.addEventListener("click", function () {
      var aberto = botaoMenu.getAttribute("aria-expanded") === "true";
      botaoMenu.setAttribute("aria-expanded", String(!aberto));
      navPrincipal.setAttribute("data-aberto", String(!aberto));
      if (fundoMenu) fundoMenu.setAttribute("data-aberto", String(!aberto));
      document.body.style.overflow = aberto ? "" : "hidden";
    });
    if (fundoMenu) fundoMenu.addEventListener("click", fecharMenu);
    navPrincipal.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", fecharMenu);
    });
    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") fecharMenu();
    });
  }

  /* ---------- Cabeçalho encolhe ao rolar ---------- */
  var cabecalho = document.querySelector(".cabecalho");
  if (cabecalho) {
    window.addEventListener("scroll", function () {
      cabecalho.classList.toggle("rolado", window.scrollY > 30);
    });
  }

  /* ---------- Marcar link ativo do menu pela página atual ---------- */
  var paginaAtual = (location.pathname.split("/").pop() || "index.html");
  document.querySelectorAll(".nav-principal a").forEach(function (link) {
    var destino = link.getAttribute("href");
    if (destino === paginaAtual || (paginaAtual === "" && destino === "index.html")) {
      link.classList.add("ativo");
    }
  });

  /* ---------- Carrossel do topo (hero) ---------- */
  var heroSlides = document.querySelectorAll(".hero-slide");
  var heroPontosWrap = document.querySelector(".hero-pontos");
  if (heroSlides.length > 1) {
    var heroIndice = 0;
    var heroPontos = [];

    heroSlides.forEach(function (_, i) {
      var ponto = document.createElement("button");
      ponto.type = "button";
      ponto.setAttribute("aria-label", "Mostrar imagem " + (i + 1));
      ponto.addEventListener("click", function () {
        mostrarSlide(i);
      });
      heroPontosWrap.appendChild(ponto);
      heroPontos.push(ponto);
    });

    function mostrarSlide(i) {
      heroSlides[heroIndice].classList.remove("ativo");
      heroPontos[heroIndice].classList.remove("ativo");
      heroIndice = i;
      heroSlides[heroIndice].classList.add("ativo");
      heroPontos[heroIndice].classList.add("ativo");
    }

    heroSlides[0].classList.add("ativo");
    heroPontos[0].classList.add("ativo");

    var heroAutoplay = setInterval(function () {
      mostrarSlide((heroIndice + 1) % heroSlides.length);
    }, 6000);

    document.querySelector(".hero").addEventListener("mouseenter", function () {
      clearInterval(heroAutoplay);
    });
  }

  /* ---------- Depoimentos (carrossel) ---------- */
  var depoimentoSlides = document.querySelectorAll(".depoimento-slide");
  if (depoimentoSlides.length) {
    var depIndice = 0;
    var pontosWrap = document.querySelector(".depoimento-pontos");
    var pontos = [];

    depoimentoSlides.forEach(function (_, i) {
      var p = document.createElement("button");
      p.type = "button";
      p.setAttribute("aria-label", "Ver depoimento " + (i + 1));
      p.addEventListener("click", function () { irPara(i); });
      pontosWrap.appendChild(p);
      pontos.push(p);
    });

    function irPara(i) {
      depoimentoSlides[depIndice].classList.remove("ativo");
      pontos[depIndice].classList.remove("ativo");
      depIndice = (i + depoimentoSlides.length) % depoimentoSlides.length;
      depoimentoSlides[depIndice].classList.add("ativo");
      pontos[depIndice].classList.add("ativo");
    }

    depoimentoSlides[0].classList.add("ativo");
    pontos[0].classList.add("ativo");

    var btnAnterior = document.querySelector(".depoimento-controles .anterior");
    var btnProximo = document.querySelector(".depoimento-controles .proximo");
    if (btnAnterior) btnAnterior.addEventListener("click", function () { irPara(depIndice - 1); });
    if (btnProximo) btnProximo.addEventListener("click", function () { irPara(depIndice + 1); });

    var depAutoplay = setInterval(function () { irPara(depIndice + 1); }, 7000);
    document.querySelector(".depoimentos").addEventListener("mouseenter", function () {
      clearInterval(depAutoplay);
    });
  }

  /* ---------- Abas do cardápio ---------- */
  var abaBotoes = document.querySelectorAll(".aba-botao");
  if (abaBotoes.length) {
    abaBotoes.forEach(function (botao) {
      botao.addEventListener("click", function () {
        var destino = botao.getAttribute("data-aba");

        abaBotoes.forEach(function (b) { b.classList.remove("ativo"); });
        botao.classList.add("ativo");

        document.querySelectorAll(".painel-aba").forEach(function (painel) {
          painel.classList.toggle("ativo", painel.id === destino);
        });
      });
    });

    /* Permite abrir uma aba específica via #hash, ex: cardapio.html#bebidas */
    var hash = location.hash.replace("#", "");
    if (hash) {
      var botaoAlvo = document.querySelector('.aba-botao[data-aba="' + hash + '"]');
      if (botaoAlvo) botaoAlvo.click();
    }
  }

  /* ---------- Galeria / lightbox ---------- */
  var lightbox = document.querySelector(".lightbox");
  if (lightbox) {
    var lbImagem = lightbox.querySelector("img");
    var lbLegenda = lightbox.querySelector(".lightbox-legenda");
    var albumAtual = [];
    var fotoIndice = 0;

    function abrirLightbox(album, indice) {
      albumAtual = album;
      fotoIndice = indice;
      atualizarFoto();
      lightbox.classList.add("aberto");
      document.body.style.overflow = "hidden";
    }

    function atualizarFoto() {
      var foto = albumAtual[fotoIndice];
      lbImagem.src = foto.src;
      lbImagem.alt = foto.legenda || "Foto da Pizzaria do Bigode";
      lbLegenda.textContent = foto.legenda || "";
    }

    function fecharLightbox() {
      lightbox.classList.remove("aberto");
      document.body.style.overflow = "";
    }

    document.querySelectorAll(".cartao-album").forEach(function (cartao) {
      cartao.addEventListener("click", function () {
        var dados = JSON.parse(cartao.getAttribute("data-album"));
        abrirLightbox(dados, 0);
      });
    });

    lightbox.querySelector(".lightbox-fechar").addEventListener("click", fecharLightbox);
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) fecharLightbox();
    });
    lightbox.querySelector(".lightbox-anterior").addEventListener("click", function () {
      fotoIndice = (fotoIndice - 1 + albumAtual.length) % albumAtual.length;
      atualizarFoto();
    });
    lightbox.querySelector(".lightbox-proximo").addEventListener("click", function () {
      fotoIndice = (fotoIndice + 1) % albumAtual.length;
      atualizarFoto();
    });
    window.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("aberto")) return;
      if (e.key === "Escape") fecharLightbox();
      if (e.key === "ArrowLeft") lightbox.querySelector(".lightbox-anterior").click();
      if (e.key === "ArrowRight") lightbox.querySelector(".lightbox-proximo").click();
    });
  }

  /* ---------- Formulários (sem backend: mostra confirmação) ---------- */
  document.querySelectorAll("form[data-confirmacao]").forEach(function (formulario) {
    formulario.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = formulario.querySelector(".mensagem-status");
      if (status) {
        status.textContent = formulario.getAttribute("data-confirmacao");
        status.classList.add("mostrar");
      }
      formulario.reset();
    });
  });

  /* ---------- Botão "voltar ao topo" ---------- */
  var botaoTopo = document.querySelector(".botao-topo");
  if (botaoTopo) {
    window.addEventListener("scroll", function () {
      botaoTopo.classList.toggle("mostrar", window.scrollY > 480);
    });
    botaoTopo.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Ano automático no rodapé ---------- */
  document.querySelectorAll(".ano-atual").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();