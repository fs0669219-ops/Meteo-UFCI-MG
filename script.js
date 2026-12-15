
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".nav-item");
  const pages = document.querySelectorAll(".page");
  const pageTitle = document.getElementById("page-title");
  const clock = document.getElementById("clock");

  const titles = {
    inicio: "VISÃO GERAL",
    tempo: "CONDIÇÕES ATUAIS",
    graficos: "ANÁLISE GRÁFICA",
    historico: "BANCO DE DADOS",
    vento: "MONITORAMENTO DO VENTO",
    chuva: "PLUVIOMETRIA",
    mapa: "MAPA OPERACIONAL",
    alertas: "CENTRAL DE ALERTAS",
    relatorios: "RELATÓRIOS",
    estacao: "ESTAÇÃO FÍSICA",
    configuracoes: "CONFIGURAÇÕES"
  };

  function openPage(pageId) {
    const targetPage = document.getElementById(pageId);

    if (!targetPage || !targetPage.classList.contains("page")) {
      return;
    }

    pages.forEach(page => page.classList.remove("active"));
    buttons.forEach(button => button.classList.remove("active"));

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
      openPage(button.dataset.page);
    });
  });

  function updateClock() {
    if (!clock) return;

    const now = new Date();

    clock.textContent = now.toLocaleTimeString("pt-BR", {
      timeZone: "America/Sao_Paulo",
      hour12: false
    });
  }

  updateClock();
  setInterval(updateClock, 1000);

  openPage("inicio");

  if (window.lucide) {
    window.lucide.createIcons();
  }
});
