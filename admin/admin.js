document.addEventListener('DOMContentLoaded', () => {
    loadData();
});

function loadData() {
    const tableBody = document.getElementById('student-table-body');
    const totalDisplay = document.getElementById('total-count');
    
    // Data get karna
    let students = JSON.parse(localStorage.getItem('allStudents')) || [];
    
    // Counter update
    totalDisplay.innerText = students.length.toLocaleString('fa-IR');

    // Table populate karna
    tableBody.innerHTML = "";
    
    if (students.length === 0) {
        tableBody.innerHTML = "<tr><td colspan='5'>هیچ داده‌ای ثبت نشده است</td></tr>";
        return;
    }

    students.forEach((student, index) => {
        tableBody.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td style="font-family: monospace;">${student.pass}</td>
                <td>${student.date || '---'}</td>
                <td>
                    <button class="btn-delete" onclick="deleteEntry(${index})">حذف</button>
                </td>
            </tr>
        `;
    });
}

function deleteEntry(index) {
    if (confirm("آیا از حذف این دانشجو اطمینان دارید؟")) {
        let students = JSON.parse(localStorage.getItem('allStudents')) || [];
        students.splice(index, 1);
        localStorage.setItem('allStudents', JSON.stringify(students));
        loadData(); // Table refresh karein
    }
}