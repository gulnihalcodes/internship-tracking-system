const apiUrl = "/students";
let updateId = null;

function getStudents() {
    fetch(apiUrl)
        .then(response => response.json())
        .then(students => {
            const table = document.getElementById("studentTable");
            const total = document.getElementById("totalStudents");
            const activeCompany = document.getElementById("activeCompany");

            table.innerHTML = "";
            total.innerText = students.length;

            if (students.length === 0) {
                activeCompany.innerText = "-";
                table.innerHTML = `
                    <tr>
                        <td colspan="5" class="empty-row">Henüz staj kaydı eklenmedi.</td>
                    </tr>
                `;
                return;
            }

            const companyCounts = {};
            students.forEach(student => {
                const company = student.email || "Belirtilmedi";
                companyCounts[company] = (companyCounts[company] || 0) + 1;
            });

            const mostActiveCompany = Object.keys(companyCounts).reduce((a, b) =>
                companyCounts[a] > companyCounts[b] ? a : b
            );

            activeCompany.innerText = mostActiveCompany;

            students.forEach(student => {
                table.innerHTML += `
                    <tr>
                        <td>${student.name}</td>
                        <td>${student.email}</td>
                        <td>${student.department || "-"}</td>
                        <td><span class="status">Devam Ediyor</span></td>
                        <td>
                            <button class="update-btn" onclick="editStudent(${student.id}, '${student.name}', '${student.email}', '${student.department || ""}')">Düzenle</button>
                            <button class="delete-btn" onclick="deleteStudent(${student.id})">Sil</button>
                        </td>
                    </tr>
                `;
            });
        });
}

function saveStudent() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const department = document.getElementById("department").value.trim();

    if (!name || !email || !department) {
        alert("Lütfen tüm alanları doldur.");
        return;
    }

    const student = { name, email, department };

    if (updateId === null) {
        fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student)
        }).then(() => {
            clearForm();
            getStudents();
        });
    } else {
        fetch(`${apiUrl}/${updateId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student)
        }).then(() => {
            clearForm();
            getStudents();
        });
    }
}

function editStudent(id, name, email, department) {
    updateId = id;

    document.getElementById("name").value = name;
    document.getElementById("email").value = email;
    document.getElementById("department").value = department;

    document.getElementById("formTitle").innerText = "Staj Kaydını Güncelle";
    document.getElementById("saveBtn").innerText = "Güncelle";

    document.getElementById("stajekle").scrollIntoView({ behavior: "smooth" });
}

function deleteStudent(id) {
    fetch(`${apiUrl}/${id}`, {
        method: "DELETE"
    }).then(() => getStudents());
}

function clearForm() {
    updateId = null;

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("department").value = "";

    document.getElementById("formTitle").innerText = "Yeni Staj Kaydı Ekle";
    document.getElementById("saveBtn").innerText = "Kaydet";
}

function updateClock() {
    document.getElementById("clock").innerText =
        new Date().toLocaleTimeString("tr-TR");
}

setInterval(updateClock, 1000);
updateClock();
getStudents();