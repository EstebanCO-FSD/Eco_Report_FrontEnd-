const API_URL = "http://127.0.0.1:8000/reports";

document.getElementById("reportForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const reportData = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        location: document.getElementById("location").value,
        severity: parseInt(document.getElementById("severity").value),
        reporter_email: document.getElementById("email").value
    };

    const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reportData)
    });

    if (res.ok) {
        document.getElementById("reportForm").reset();
        document.getElementById("successMessage").classList.remove("d-none");
        setTimeout(() => {
            document.getElementById("successMessage").classList.add("d-none");
        }, 3000);
    }
});