/* ===================================================
   V MASTER SYSTEM – MAIN.JS
   1 chủ nhân – 1 hệ thống – mở rộng vô hạn
=================================================== */

/* 1️⃣ Kiểm tra trạng thái online / offline */
function updateOnlineStatus() {
  const status = navigator.onLine ? "online" : "offline";
  document.body.setAttribute("data-status", status);
}

window.addEventListener("online", updateOnlineStatus);
window.addEventListener("offline", updateOnlineStatus);
updateOnlineStatus();

/* 2️⃣ Cuộn mượt khi click menu */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href"))
        .scrollIntoView({ behavior: "smooth" });
    });
  });
});

/* 3️⃣ Nút gọi nhanh (có thể gắn hotline thật) */
function callHotline(phone) {
  window.location.href = "tel:" + phone;
}

/* 4️⃣ Lưu thông tin khách tiềm năng (local – không rủi ro) */
function saveLead(data) {
  let leads = JSON.parse(localStorage.getItem("vmaster_leads")) || [];
  leads.push({
    ...data,
    time: new Date().toISOString()
  });
  localStorage.setItem("vmaster_leads", JSON.stringify(leads));
}

/* 5️⃣ Ví dụ sử dụng saveLead */
function submitContact(name, phone, service) {
  if (!name || !phone) {
    alert("Vui lòng nhập đầy đủ thông tin");
    return;
  }

  saveLead({ name, phone, service });
  alert("Đã gửi yêu cầu – V MASTER sẽ liên hệ sớm");
}

/* 6️⃣ Kiểm tra PWA đã cài hay chưa */
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  window.deferredPrompt = e;
});

/* 7️⃣ Debug an toàn (có thể tắt khi bán) */
console.log("V MASTER SYSTEM READY");