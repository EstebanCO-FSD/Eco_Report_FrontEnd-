const API_URL = "http://127.0.0.1:8000/reports";

const params = new URLSearchParams(window.location.search);
const reportId = params.get("id");

async function loadReport() {
    const res = await fetch(`${API_URL}/${reportId}`);
    const report = await res.json();

    document.getElementById("title").value = report.title;
    document.getElementById("description").value = report.description;
    document.getElementById("location").value = report.location || "";
    document.getElementById("severity").value = report.severity;
    document.getElementById("email").value = report.reporter_email || "";
}

document.getElementById("reportForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const reportData = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        location: document.getElementById("location").value,
        severity: parseInt(document.getElementById("severity").value),
        reporter_email: document.getElementById("email").value
    };

    const res = await fetch(`${API_URL}/${reportId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reportData)
    });

    if (res.ok) {
        document.getElementById("successMessage").classList.remove("d-none");
        setTimeout(() => {
            window.location.href = "consult.html";
        }, 2000);
    }
});

loadReport();