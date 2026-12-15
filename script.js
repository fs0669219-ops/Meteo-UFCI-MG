
// METEO-UFCI-MG
// Sistema de navegação do centro meteorológico

document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".nav-item");
  const pages = document.querySelectorAll(".page");
  const pageTitle = document.getElementById("page-title");

  const titles = {
    inicio: "Visão geral",
    tempo: "Tempo atual",
    graficos: "Gráficos",
    historico: "Histórico",
    vento: "Monitoramento do vento",
    chuva: "Monitoramento da chuva",
    mapa: "Mapa da estação",
    alertas: "Alertas meteorológicos",
    relatorios: "Relatórios",
    configuracoes: "Configurações"
  };

  function openPage(pageId) {
    const targetPage = document.getElementById(pageId);

    if (!targetPage || !targetPage.classList.contains("page")) {
      return;
    }

    pages.forEach(page => {
      page.classList.remove("active");
    });

    buttons.forEach(button => {
      button.classList.remove("active");
    });

    targetPage.classList.add("active");

    const activeButton = document.querySelector(
      `.nav-item[data-page="${pageId}"]`
    );

    if (activeButton) {
      activeButton.classList.add("active");
    }

    if (pageTitle) {
      pageTitle.textContent = titles[pageId] || "METEO-UFCI-MG";
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const pageId = button.dataset.page;
      openPage(pageId);
    });
  });

  // Inicia sempre na visão geral
  openPage("inicio");

  // Atualiza os ícones Lucide, caso a biblioteca esteja disponível
  if (window.lucide) {
    window.lucide.createIcons();
  }
});
