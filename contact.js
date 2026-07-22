const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value;

    let email = document.getElementById("email").value;

    let phone = document.getElementById("phone").value;

    let subject = document.getElementById("subject").value;

    let message = document.getElementById("message").value;

    let text =
`🍽️ طلب تواصل جديد

👤 الاسم: ${name}

📧 البريد: ${email}

📱 الهاتف: ${phone}

📝 الموضوع: ${subject}

💬 الرسالة:
${message}`;

    let whatsapp =
`https://wa.me/201001234567?text=${encodeURIComponent(text)}`;

    window.open(whatsapp,"_blank");

});
    
    // كود إرسال الرسالة إلى واتساب

const form = document.getElementById("contactForm");

// .... باقي الكود


// ==========================
// Scroll To Top
// ==========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};