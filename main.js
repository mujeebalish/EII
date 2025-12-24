document.addEventListener('DOMContentLoaded', () => {
    const adminBtn = document.getElementById('adminBtn');
    
    adminBtn.addEventListener('click', () => {
        const password = prompt("لطفاً رمز عبور مدیر را وارد کنید:");
        
        // Agar user 'Cancel' dabaye toh password null hota hai
        if (password === null) {
            return; // Kuch mat karo, chup-chap band ho jao
        }

        // Agar password sahi hai
        if (password === "1234") {
            window.location.href = "admin/admin.html";
        } 
        // Agar password khali hai toh error mat dikhao, bas ruk jao
        else if (password.trim() === "") {
            alert("لطفاً رمز عبور را وارد کنید");
        }
        // Sirf tab error dikhao jab galat password likha ho
        else {
            alert("خطا: رمز عبور اشتباه است!");
        }
    });

    // Student counter update (Pehle wala logic sahi tha)
    const students = JSON.parse(localStorage.getItem('allStudents')) || [];
    const statusText = document.querySelector('p');
    if (students.length > 0) {
        statusText.innerHTML += `<br><b style="color:#005a31">تعداد دانشجویان: ${students.length.toLocaleString('fa-IR')}</b>`;
    }
});