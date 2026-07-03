requireAuth();

let guests = [];

async function loadGuests() {
  try {
    guests = await apiFetch("/guests");
    updateStats();
    renderGuests();
  } catch (err) {
    console.error("Erro ao carregar convidados:", err);
  }
}

function initial(name) {
  return name.trim().charAt(0).toUpperCase();
}

function fullName(g) {
  return `${g.first_name} ${g.last_name}`;
}

function updateStats() {
  const arrived = guests.filter(g => g.check_ed === 1).length;
  document.getElementById("statTotal").textContent = guests.length;
  document.getElementById("statArrived").textContent = arrived;
  document.getElementById("statPending").textContent = guests.length - arrived;
}

function renderGuests() {
  const q = document.getElementById("searchInput").value.toLowerCase();
  const list = document.getElementById("guestList");
  const filtered = q
    ? guests.filter(g =>
        fullName(g).toLowerCase().includes(q) ||
        (g.phone || "").includes(q) ||
        String(g.table_number).includes(q))
    : guests;

  if (!filtered.length) {
    list.innerHTML = `<div class="empty-state">No guests found matching your search.</div>`;
    return;
  }

  list.innerHTML = filtered.map((g) => {
    const checked = g.check_ed === 1;
    const avatarClass = checked ? "green" : "purple";
    const time = g.checkin_time_display || "";
    return `
      <div class="guest-card ${checked ? "checked-in" : ""}" id="card-${g.id}">
        <div class="g-avatar ${avatarClass}">${initial(fullName(g))}</div>
        <div class="g-info">
          <div class="g-name">${fullName(g)}</div>
          <div class="g-phone">${g.phone || ""}</div>
          <div class="g-tags">
            <span class="tag-table">Table ${g.table_number}</span>
            ${checked ? `<span class="tag-checked">Checked in${time ? " at " + time : ""}</span>` : ""}
          </div>
        </div>
        ${checked
          ? `<div class="checked-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2.5">
                <circle cx="12" cy="12" r="10" stroke="#22c55e" stroke-width="1.8"/>
                <polyline points="9 12 11 14 15 10"/>
              </svg>
            </div>`
          : `<button class="btn-checkin" onclick="checkIn(${g.id})">Check In</button>`
        }
      </div>`;
  }).join("");
}

async function checkIn(id) {
  const guest = guests.find(g => g.id === id);
  if (!guest) return;

  try {
    await apiFetch(`/guests/${id}/checkin`, { method: "PUT" });

    const time = pushRecentCheckin({ name: fullName(guest), table: guest.table_number });
    guest.check_ed = 1;
    guest.checkin_time_display = time;

    updateStats();
    renderGuests();

    document.getElementById("toastMsg").textContent = `${fullName(guest)} checked in at ${time}`;
    new bootstrap.Toast(document.getElementById("successToast"), { delay: 3000 }).show();
  } catch (err) {
    alert(err.message);
  }
}

document.getElementById("searchInput").addEventListener("input", renderGuests);

fillUserArea();
loadGuests();