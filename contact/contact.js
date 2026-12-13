
// ================= CONTACT WHATSAPP =================

function initializeContactWhatsApp() {

    const button = document.getElementById("whatsappSubmit");
    const form = document.getElementById("contactForm");

    if (!button || !form) return;

    button.addEventListener("click", function () {

        if (!form.reportValidity()) return;

        const name = document.getElementById("contactName").value.trim();
        const phone = document.getElementById("contactPhone").value.trim();
        const project = document.getElementById("projectType").value;
        const email = document.getElementById("contactEmail").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        const whatsappMessage =
`Hello Asmita Developers,

I am interested in your construction services.

Name: ${name}
Phone: ${phone}
Project Type: ${project}
Email: ${email}

Project Requirements:
${message}

Please contact me regarding my inquiry.

Thank you.`;

        const whatsappURL =
            "https://wa.me/919833224641?text=" +
            encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank");

    });

}

// Make function accessible to index.html
window.initializeContactWhatsApp = initializeContactWhatsApp;
