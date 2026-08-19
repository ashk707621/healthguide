function searchHealth() {

    const input = document
        .getElementById("searchInput")
        .value
        .trim()
        .toLowerCase();

    const result = document.getElementById("searchResult");

    if (input === "") {
        result.textContent = "Please enter a symptom to search.";
        return;
    }

    const pages = {
        "fever": "fever.html",
        "headache": "headache.html",
        "cough": "cough.html",
        "cold": "cough.html",
        "cough and cold": "cough.html",
        "stomach pain": "stomach-pain.html",
        "back pain": "back-pain.html",
        "chest pain": "chest-pain.html"
    };

    if (pages[input]) {

        window.location.href = pages[input];

    } else {

        result.textContent =
            "We don't have information on this symptom yet. Please try fever, headache, cough, stomach pain, back pain or chest pain.";

    }
}
