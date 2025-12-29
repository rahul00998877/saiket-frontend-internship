/* Smooth navigation */
function goSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

/* Hero CTA */
function startTrial() {
    alert("🎉 Free Trial Activated!\nWelcome to TechNova.");
}

/* Feature cards */
function featureClick(feature) {
    alert("ℹ️ Feature Selected:\n" + feature);
}

/* Contact form */
function submitForm() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("⚠️ Please fill all fields.");
        return;
    }

    if (!email.includes("@")) {
        alert("⚠️ Enter a valid email.");
        return;
    }

    alert("✅ Message sent successfully!\nThank you, " + name);

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
}

/* Page loaded */
window.onload = () => {
    console.log("TechNova loaded successfully");
};
