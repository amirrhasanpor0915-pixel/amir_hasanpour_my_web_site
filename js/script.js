"use strict";

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("open");
});

const dropdowns = document.querySelectorAll(".mega-dropdown");
for (let drop of dropdowns) {
    drop.addEventListener("mouseenter", () => {
        const menu = drop.querySelector(".mega-menu");
        if (menu) menu.style.display = "block";
    });
    drop.addEventListener("mouseleave", () => {
        const menu = drop.querySelector(".mega-menu");
        if (menu) menu.style.display = "none";
    });
}

const downloadBtn = document.querySelector(".auth-buttons .btn-outline");
const downloadPopup = document.querySelector("#downloadPopup");

if (downloadBtn && downloadPopup) {
    downloadBtn.addEventListener("mouseenter", () => {
        downloadPopup.style.display = "block";
    });
    downloadBtn.addEventListener("mouseleave", () => {
        setTimeout(() => {
            if (!downloadPopup.matches(":hover")) {
                downloadPopup.style.display = "none";
            }
        }, 200);
    });
    downloadPopup.addEventListener("mouseleave", () => {
        downloadPopup.style.display = "none";
    });
}



const tabBtns = document.querySelectorAll(".tab-btn");
const removeActiveTab = () => {
    for (let btn of tabBtns) {
        btn.classList.remove("active");
    }
};
for (let btn of tabBtns) {
    btn.addEventListener("click", () => {
        removeActiveTab();
        btn.classList.add("active");
    });
}

const chartBars = document.querySelector("#chartBars");

const barData = [
    { label: "طلا", value: 909, unit: "ت" },
    { label: "سکه", value: 812, unit: "ت" },
    { label: "ریال", value: 678, unit: "ت" },
    { label: "دلار", value: 420, unit: "ت" },
    { label: "سود بانکی", value: 280, unit: "ت" },
    { label: "شاخص بورس", value: 180, unit: "ت" },
];

for (let item of barData) {
    const barItem = document.createElement("div");
    barItem.className = "bar-item";

    const widthPercent = (item.value / 1000) * 100;

    barItem.innerHTML = `
        <div class="bar-label">${item.label}</div>
        <div class="bar-track">
            <div class="bar-fill" style="width: ${widthPercent}%">${item.value} ${item.unit}</div>
        </div>
    `;
    chartBars.appendChild(barItem);
}

const timeBtns = document.querySelectorAll(".time-btn");
const removeActiveTime = () => {
    for (let btn of timeBtns) {
        btn.classList.remove("active");
    }
};
for (let btn of timeBtns) {
    btn.addEventListener("click", () => {
        removeActiveTime();
        btn.classList.add("active");
    });
}

const faqList = document.querySelector("#faqList");

const faqData = [
    {
        question: "صراف چیست؟",
        answer: "صراف یک پلتفرم سرمایه‌گذاری هوشمند در حوزه ارزهای دیجیتال است که با فراهم کردن محیطی ساده و کاربرپسند، سرمایه‌گذاری را برای همه آسان کرده است."
    },
    {
        question: "چرا به صراف اعتماد کنم؟",
        answer: "صراف دارای مجوز از بانک مرکزی و زیر نظر نهادهای نظارتی فعالیت می‌کند. تمامی تراکنش‌ها در بستر امن انجام می‌شود."
    },
    {
        question: "پشتیبانی صراف در چه ساعاتی پاسخگو است؟",
        answer: "ساعات کار پشتیبانی صراف ۲۴ ساعته و در تمامی روزهای هفته (شبانه‌روزی) است."
    },
    {
        question: "برای سرمایه‌گذاری در بازار ارزهای دیجیتال چقدر باید زمان بگذارم؟",
        answer: "با صراف، این مسیر بسیار ساده‌تر می‌شود. شما می‌توانید با صرف زمان کمتری تصمیم‌های دقیق‌تری بگیرید."
    }
];

for (let item of faqData) {
    const faqItem = document.createElement("div");
    faqItem.className = "faq-item";

    faqItem.innerHTML = `
        <div class="faq-question">
            <span>${item.question}</span>
            <i class='bx bx-chevron-down'></i>
        </div>
        <div class="faq-answer">
            <p>${item.answer}</p>
        </div>
    `;

    faqList.appendChild(faqItem);
}

const faqItems = document.querySelectorAll(".faq-item");
const removeActiveFaq = () => {
    for (let item of faqItems) {
        item.classList.remove("active");
    }
};
for (let item of faqItems) {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
        if (item.classList.contains("active")) {
            item.classList.remove("active");
        } else {
            removeActiveFaq();
            item.classList.add("active");
        }
    });
}

const faqTabBtns = document.querySelectorAll(".faq-tab-btn");
const removeActiveFaqTab = () => {
    for (let btn of faqTabBtns) {
        btn.classList.remove("active");
    }
};
for (let btn of faqTabBtns) {
    btn.addEventListener("click", () => {
        removeActiveFaqTab();
        btn.classList.add("active");
    });
}

const ctaForm = document.querySelector(".cta-form");
const ctaInput = document.querySelector(".cta-form input");
const ctaBtn = document.querySelector(".cta-form .btn-dark");

ctaForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const phone = ctaInput.value.trim();
    if (phone.length === 11 && phone.startsWith("09")) {
        alert(`لینک دانلود به شماره ${phone} ارسال شد.`);
        ctaInput.value = "";
    } else {
        alert("لطفاً شماره موبایل معتبر وارد کنید.");
    }
});

console.log("✅ صراف لندینگ کامل لود شد!");