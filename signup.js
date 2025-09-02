document.getElementById("signupForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();
    const notification = document.getElementById("notification");

    if (!username || !email || !password || !confirmPassword) {
        notification.textContent = "❌ يرجى إدخال جميع البيانات";
        notification.className = "notification error";
        notification.style.display = "block";
        return;
    }

    if (password !== confirmPassword) {
        notification.textContent = "كلمة المرور غير متطابقة!";
        notification.className = "notification error";
        notification.style.display = "block";
        return;
    }

    if (password.length < 6) {
        notification.textContent = "كلمة المرور يجب أن تكون 6 أحرف على الأقل!";
        notification.className = "notification error";
        notification.style.display = "block";
        return;
    }

    // تخزين البيانات في localStorage
    localStorage.setItem("username", username);
    localStorage.setItem("password", password);

    notification.textContent = "✅ تم إنشاء الحساب بنجاح!";
    notification.className = "notification success";
    notification.style.display = "block";

    setTimeout(() => {
        window.location.href = "login.html";
    }, 1500);
});
