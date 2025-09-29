const API_URL = "http://127.0.0.1:8000/reports";

const severityLabels = {
    1: { text: "Muy bajo", color: "success" },
    2: { text: "Bajo", color: "info" },
    3: { text: "Medio", color: "warning" },
    4: { text: "Alto", color: "danger" },
    5: { text: "Crítico", color: "dark" }
};

async function loadReports() {
    const res = await fetch(API_URL);
    let reports = await res.json();

    reports.sort((a, b) => {
        if (b.severity !== a.severity) return b.severity - a.severity;
        return new Date(b.created_at) - new Date(a.created_at);
    });

    const grouped = {};
    reports.forEach(r => {
        const date = new Date(r.created_at).toLocaleDateString("es-CO", {
            year: "numeric",
            month: "long",
            day: "numeric"
        });
        if (!grouped[date]) grouped[date] = [];
        grouped[date].push(r);
    });

    const container = document.getElementById("reportsContainer");
    container.innerHTML = "";

    for (const date in grouped) {
        container.innerHTML += `<h4 class="mt-4 text-muted">${date}</h4>`;
        grouped[date].forEach(report => {
            const sev = severityLabels[report.severity];
            container.innerHTML += `
            <div class="card mb-3 shadow-sm border-${sev.color} position-relative">
              <div class="card-actions">
                <button class="btn btn-sm btn-outline-primary me-1" onclick="editReport('${report._id}')">✏️</button>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteReport('${report._id}')">🗑️</button>
              </div>
              <div class="card-body">
                <h5 class="card-title">${report.title}</h5>
                <h6 class="card-subtitle mb-2 text-${sev.color}">
                  Severidad: ${report.severity} - ${sev.text}
                </h6>
                <p class="card-text">${report.description}</p>
                <p class="card-text"><small class="text-muted">📍 ${report.location || "No especificada"}</small></p>
                <p class="card-text"><small class="text-muted">👤 ${report.reporter_email || "Anónimo"}</small></p>
                <p class="card-text"><small class="text-muted">🕒 ${new Date(report.created_at).toLocaleString()}</small></p>
              </div>
            </div>`;
        });
    }
}

function editReport(id) {
    window.location.href = `edit.html?id=${id}`;
}

async function deleteReport(id) {
    if (confirm("¿Seguro que deseas eliminar este reporte?")) {
        const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        if (res.ok) {
            alert("🗑️ Reporte eliminado con éxito");
            loadReports();
        } else {
            alert("❌ No se pudo eliminar el reporte");
        }
    }
}

loadReports();