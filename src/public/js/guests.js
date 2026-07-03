requireAuth();

let guests = [];

async function loadGuests() {
  try {
    guests = await apiFetch("/guests");
    filterTable();
  } catch (err) {
    console.error("Erro ao carregar convidados:", err);
  }
}

function statusLabel(g) {
  return g.check_ed === 1 ? "checked" : "pending";
}

function fullName(g) {
  return `${g.first_name} ${g.last_name}`;
}

function renderTable(list) {
  const tbody = document.getElementById("guestBody");
  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:2rem;color:#9ca3af;">No guests found.</td></tr>`;
    return;
  }
  tbody.innerHTML = list.map((g) => `
    <tr>
      <td class="td-name">${fullName(g)}</td>
      <td class="td-email">${g.mail || ""}</td>
      <td class="td-phone">${g.phone || ""}</td>
      <td class="td-table">${g.table_number}</td>
      <td>
        ${g.check_ed === 1
          ? '<span class="badge-checked">Checked In</span>'
          : '<span class="badge-pending">Pending</span>'}
      </td>
      <td>
        <div class="td-actions">
          <button class="action-btn" onclick="openEdit(${g.id})" title="Edit">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#374151" stroke-width="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </button>
          <button class="action-btn del" onclick="deleteGuest(${g.id})" title="Delete">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2">
              <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6"/><path d="M14 11v6"/>
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
          </button>
        </div>
      </td>
    </tr>
  `).join("");
}

function filterTable() {
  const q = document.getElementById("searchInput").value.toLowerCase();
  const s = document.getElementById("statusFilter").value;
  const filtered = guests.filter(g => {
    const matchSearch = !q
      || fullName(g).toLowerCase().includes(q)
      || (g.mail || "").toLowerCase().includes(q)
      || (g.phone || "").includes(q)
      || String(g.table_number).includes(q);
    const matchStatus = !s || statusLabel(g) === s;
    return matchSearch && matchStatus;
  });
  renderTable(filtered);
}

function splitName(full) {
  const parts = full.trim().split(" ");
  const first_name = parts.shift() || "";
  const last_name = parts.join(" ") || first_name;
  return { first_name, last_name };
}

async function addGuest() {
  const fullNameInput = document.getElementById("newName").value.trim();
  const mail = document.getElementById("newEmail").value.trim();
  const phone = document.getElementById("newPhone").value.trim();
  const table_number = parseInt(document.getElementById("newTable").value) || 1;
  const check_ed = document.getElementById("newStatus").value === "checked" ? 1 : 0;

  if (!fullNameInput) return;
  const { first_name, last_name } = splitName(fullNameInput);

  try {
    await apiFetch("/guests", {
      method: "POST",
      body: JSON.stringify({ first_name, last_name, mail, phone, table_number, check_ed }),
    });

    await loadGuests();
    bootstrap.Modal.getInstance(document.getElementById("addGuestModal")).hide();
    document.getElementById("newName").value = "";
    document.getElementById("newEmail").value = "";
    document.getElementById("newPhone").value = "";
    document.getElementById("newTable").value = "";
    document.getElementById("newStatus").value = "pending";
  } catch (err) {
    alert(err.message);
  }
}

function openEdit(id) {
  const g = guests.find(x => x.id === id);
  if (!g) return;
  document.getElementById("editIndex").value = id;
  document.getElementById("editName").value = fullName(g);
  document.getElementById("editEmail").value = g.mail || "";
  document.getElementById("editPhone").value = g.phone || "";
  document.getElementById("editTable").value = g.table_number;
  document.getElementById("editStatus").value = statusLabel(g);
  new bootstrap.Modal(document.getElementById("editGuestModal")).show();
}

async function saveEdit() {
  const id = parseInt(document.getElementById("editIndex").value);
  const fullNameInput = document.getElementById("editName").value.trim();
  const { first_name, last_name } = splitName(fullNameInput);
  const mail = document.getElementById("editEmail").value.trim();
  const phone = document.getElementById("editPhone").value.trim();
  const table_number = parseInt(document.getElementById("editTable").value) || 1;
  const check_ed = document.getElementById("editStatus").value === "checked" ? 1 : 0;

  try {
    await apiFetch(`/guests/${id}`, {
      method: "PUT",
      body: JSON.stringify({ first_name, last_name, mail, phone, table_number, check_ed }),
    });

    await loadGuests();
    bootstrap.Modal.getInstance(document.getElementById("editGuestModal")).hide();
  } catch (err) {
    alert(err.message);
  }
}

async function deleteGuest(id) {
  const g = guests.find(x => x.id === id);
  if (!g) return;

  if (confirm(`Remove ${fullName(g)}?`)) {
    try {
      await apiFetch(`/guests/${id}`, { method: "DELETE" });
      await loadGuests();
    } catch (err) {
      alert(err.message);
    }
  }
}

document.getElementById("btnExport").addEventListener("click", () => {
  // Endpoint de exportação em PDF ainda não existe na API — fallback temporário.
  window.print();
});

fillUserArea();
loadGuests();