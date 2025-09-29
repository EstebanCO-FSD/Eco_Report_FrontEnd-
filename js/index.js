const API_HEALTH = "http://127.0.0.1:8000/health";
const toastEl = document.getElementById("healthToast");
const toast = new bootstrap.Toast(toastEl);
const toastMessage = document.getElementById("toastMessage");

const btnCrear = document.getElementById("btnCrear");
const btnConsultar = document.getElementById("btnConsultar");

function toggleButtons(enabled) {
    if (enabled) {
        btnCrear.classList.remove("disabled");
        btnConsultar.classList.remove("disabled");
        btnCrear.setAttribute("href", "create.html");
        btnConsultar.setAttribute("href", "consult.html");
    } else {
        btnCrear.classList.add("disabled");
        btnConsultar.classList.add("disabled");
        btnCrear.setAttribute("href", "#");
        btnConsultar.setAttribute("href", "#");
    }
}

async function checkServer(showToast = false) {
    if (showToast) {
        toastMessage.innerText = "Verificando servidor...";
        toast.show();
    }
    try {
        const res = await fetch(API_HEALTH);
        if (res.ok) {
            const data = await res.json();
            if (data.status === "ok") {
                toastEl.classList.remove("text-bg-danger");
                toastEl.classList.add("text-bg-success");
                toastMessage.innerText = "✅ Servidor en línea";
                toggleButtons(true);
                if (showToast) toast.show();
                return;
            }
        }
        throw new Error("Respuesta inesperada");
    } catch {
        toastEl.classList.remove("text-bg-success");
        toastEl.classList.add("text-bg-danger");
        toastMessage.innerText = "❌ Servidor no disponible";
        toggleButtons(false);
        if (showToast) toast.show();
    }
}

window.addEventListener("DOMContentLoaded", () => {
    checkServer(false);
});

document.getElementById("healthBtn").addEventListener("click", () => checkServer(true));