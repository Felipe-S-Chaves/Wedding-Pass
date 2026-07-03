requireAuth();

let pieChart, barChart;

async function loadDashboard() {
  try {
    const resumo = await apiFetch("/dashboard");
    const guests = await apiFetch("/guests");

    renderStats(resumo);
    renderCharts(guests, resumo);
    renderRecentCheckins();
  } catch (err) {
    console.error("Erro ao carregar dashboard:", err);
  }
}

function renderStats(resumo) {
  document.getElementById("statTotal").textContent = resumo.total;
  document.getElementById("statConfirmed").textContent = resumo.confirmados;
  document.getElementById("statPending").textContent = resumo.pendentes;

  const rate = resumo.total > 0
    ? Math.round((resumo.confirmados / resumo.total) * 100)
    : 0;
  document.getElementById("statRate").textContent = `${rate}%`;

  document.getElementById("legendChecked").textContent = `● Checked In: ${resumo.confirmados}`;
  document.getElementById("legendPending").textContent = `● Pending: ${resumo.pendentes}`;
}

function renderCharts(guests, resumo) {
  // Pie chart
  if (pieChart) pieChart.destroy();
  pieChart = new Chart(document.getElementById("pieChart"), {
    type: "pie",
    data: {
      labels: ["Checked In", "Pending"],
      datasets: [{
        data: [resumo.confirmados, resumo.pendentes],
        backgroundColor: ["#22c55e", "#f59e0b"],
        borderWidth: 0,
      }]
    },
    options: {
      plugins: { legend: { display: false } },
      cutout: 0,
    }
  });

  // Bar chart por mesa
  const tableNumbers = [...new Set(guests.map(g => g.table_number))].sort((a, b) => a - b);
  const checkedData = tableNumbers.map(t =>
    guests.filter(g => g.table_number === t && g.check_ed === 1).length
  );
  const pendingData = tableNumbers.map(t =>
    guests.filter(g => g.table_number === t && g.check_ed === 0).length
  );

  if (barChart) barChart.destroy();
  barChart = new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
      labels: tableNumbers.map(t => `Table ${t}`),
      datasets: [
        {
          label: "Checked In",
          data: checkedData,
          backgroundColor: "#22c55e",
          borderRadius: 4,
          barPercentage: 0.5,
        },
        {
          label: "Pending",
          data: pendingData,
          backgroundColor: "#f59e0b",
          borderRadius: 4,
          barPercentage: 0.5,
        }
      ]
    },
    options: {
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 11 } } },
        y: { beginAtZero: true, ticks: { stepSize: 1 }, grid: { color: "#f3f4f6" } }
      }
    }
  });
}

function renderRecentCheckins() {
  const list = getRecentCheckins();
  const container = document.getElementById("recentCheckins");

  if (!list.length) {
    container.innerHTML = `<p style="color:#9ca3af; font-size:0.85rem;">Nenhum check-in registrado nesta sessão.</p>`;
    return;
  }

  container.innerHTML = list.map(item => `
    <div class="checkin-row">
      <div class="checkin-avatar">${item.name.charAt(0).toUpperCase()}</div>
      <div>
        <div class="checkin-name">${item.name}</div>
        <div class="checkin-table">Table ${item.table}</div>
      </div>
      <div class="checkin-time">${item.time}</div>
    </div>
  `).join("");
}

fillUserArea();
loadDashboard();