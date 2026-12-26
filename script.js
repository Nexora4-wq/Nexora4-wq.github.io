// ضع رقم واتساب الخاص بالشركة: رمز الدولة ثم الرقم، بدون + وبدون مسافات
const WHATSAPP_NUMBER = "23585091617";

document.documentElement.classList.add("js");

// قائمة الهاتف
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
menuBtn.addEventListener("click", function () {
    const open = navMenu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
});
navMenu.addEventListener("click", function () {
    navMenu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", false);
});

// السنة تلقائياً
document.getElementById("year").textContent = new Date().getFullYear();

// زر العودة للأعلى + تلوين رابط القسم الحالي
const backToTop = document.getElementById("backToTop");
const sections = document.querySelectorAll("section[id]");
window.addEventListener("scroll", function () {
    backToTop.style.display = window.scrollY > 300 ? "block" : "none";
    let current = "";
    sections.forEach(function (s) {
        if (window.scrollY >= s.offsetTop - 150) current = s.id;
    });
    navMenu.querySelectorAll("a").forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === "#" + current);
    });
});
backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ظهور العناصر عند النزول
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (e.isIntersecting) {
                e.target.classList.add("show");
                observer.unobserve(e.target);
            }
        });
    });
    items.forEach(function (i) { observer.observe(i); });
} else {
    items.forEach(function (i) { i.classList.add("show"); });
}

// تصفية الأعمال
const filterButtons = document.querySelectorAll(".filters button");
filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        filterButtons.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        document.querySelectorAll(".project-card").forEach(function (card) {
            const f = btn.dataset.filter;
            card.classList.toggle("hidden", f !== "all" && card.dataset.type !== f);
        });
    });
});

// نموذج التواصل (موجود في الصفحة الرئيسية فقط)
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const note = document.getElementById("formMessage");
        if (!WHATSAPP_NUMBER) {
            note.textContent = "لم يُضف رقم الواتساب بعد في ملف script.js";
            return;
        }
        const text = "الاسم: " + document.getElementById("name").value +
            "\nالبريد: " + document.getElementById("email").value +
            "\nالرسالة: " + document.getElementById("message").value;
        note.textContent = "سيفتح واتساب الآن، اضغط إرسال لإتمام الرسالة.";
        window.location.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
    });
}
document.querySelectorAll('a[href="#services"]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const section = document.getElementById('services');
    section.classList.add('show');
    section.scrollIntoView({ behavior: 'smooth' });
  });
});
if (location.hash === '#services') {
  const s = document.getElementById('services');
  if (s) {
    s.classList.add('show');
    s.scrollIntoView();
  }
}
