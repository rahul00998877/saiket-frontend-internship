function showContent(sectionId) {
    const sections = document.querySelectorAll(".content-box");

    sections.forEach(section => {
        section.classList.remove("active");
    });

    document.getElementById(sectionId).classList.add("active");
}
