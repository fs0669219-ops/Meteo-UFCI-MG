
const chartData = {
  temp: {
    values: [21, 22, 23, 22, 24, 25, 24.5],
    color: "#3295ff",
    label: "Temperatura (°C)"
  },
  humidity: {
    values: [65, 63, 61, 60, 59, 57, 58],
    color: "#36d399",
    label: "Umidade (%)"
  },
  wind: {
    values: [8, 10, 9, 12, 14, 11, 12],
    color: "#f5b942",
    label: "Vento (km/h)"
  }
};

let selectedChart = "temp";

function drawChart(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const rect = canvas.getBoundingClientRect();
  const width = rect.width;
  const height = rect.height;
  if (!width || !height) return;

  const dpr = window.devicePixelRatio || 1;

  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const data = chartData[selectedChart];
  const values = data.values;

  const padding = { top: 20, right: 12, bottom: 28, left: 35 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const min = Math.min(...values) - 5;
  const max = Math.max(...values) + 5;

  ctx.clearRect(0, 0, width, height);

  ctx.font = "11px Arial";
  ctx.fillStyle = "#8da2ba";
  ctx.strokeStyle = "#263951";
  ctx.lineWidth = 1;

  for (let i = 0; i <= 4; i++) {
    const y = padding.top + chartHeight * i / 4;

    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();

    const value = max - (max - min) * i / 4;
    ctx.fillText(value.toFixed(0), 2, y + 4);
  }

  const points = values.map((value, index) => ({
    x: padding.left + chartWidth * index / (values.length - 1),
    y: padding.top + chartHeight * (max - value) / (max - min)
  }));

  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);

  points.slice(1).forEach(point => {
    ctx.lineTo(point.x, point.y);
  });

  ctx.strokeStyle = data.color;
  ctx.lineWidth = 3;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(points[0].x, height - padding.bottom);
  points.forEach(point => ctx.lineTo(point.x, point.y));
  ctx.lineTo(points[points.length - 1].x, height - padding.bottom);
  ctx.closePath();
  ctx.globalAlpha = 0.12;
  ctx.fillStyle = data.color;
  ctx.fill();
  ctx.globalAlpha = 1;

  points.forEach(point => {
    ctx.beginPath();
    ctx.arc(point.x, point.y, 4, 0, Math.PI * 2);
    ctx.fillStyle = data.color;
    ctx.fill();
  });

  const labels = ["08h", "09h", "10h", "11h", "12h", "13h", "14h"];

  ctx.fillStyle = "#8da2ba";
  ctx.textAlign = "center";

  points.forEach((point, index) => {
    ctx.fillText(labels[index], point.x, height - 7);
  });

  ctx.textAlign = "left";
}

function updateCharts() {
  drawChart("weather-chart");
  drawChart("weather-chart-full");
}

function selectChart(type) {
  if (!chartData[type]) return;

  selectedChart = type;

  document.querySelectorAll("[data-chart]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.chart === type
    );
  });

  updateCharts();
}

document.querySelectorAll("[data-chart]").forEach(button => {
  button.addEventListener("click", () => {
    selectChart(button.dataset.chart);
  });
});

function openPage(page) {
  document.querySelectorAll(".page").forEach(section => {
    section.hidden = section.id !== page;
  });

  document.querySelectorAll("[data-page]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === page
    );
  });

  const titles = {
    inicio: "Visão geral",
    graficos: "Gráficos",
    historico: "Histórico",
    alertas: "Alertas"
  };

  document.getElementById("page-title").textContent =
    titles[page] || "METEO-UFCI-MG";

  updateCharts();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    openPage(button.dataset.page);
  });
});

window.addEventListener("resize", updateCharts);

window.addEventListener("load", () => {
  openPage("inicio");
  selectChart("temp");
});
