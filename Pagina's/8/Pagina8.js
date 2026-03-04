function toggleDropdown() {
    const dropdown = document.getElementById('dropdown');
    dropdown.classList.toggle('open');
}

function showIframe(game) {
    document.getElementById("button-container").style.display = "none";
    document.getElementById("iframe-container").style.display = "block";
    document.getElementById("back-button").style.display = "block";
    
    const iframe = document.getElementById("game-iframe");
    if (game === "rock-paper-scissors") {
        iframe.src = "../../minigames/steen_papier_schaar/sps_index.html";
    } else if (game === "tic-tac-toe") {
        iframe.src = "../../minigames/boter_kaas_en_eieren/bke_index.html";
    }
}

function showButtons() {
    document.getElementById("button-container").style.display = "flex";
    document.getElementById("iframe-container").style.display = "none";
    document.getElementById("back-button").style.display = "none";
}