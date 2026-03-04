function toggleDropdown() {
    const dropdown = document.getElementById('dropdown');
    dropdown.classList.toggle('open');
}

function reserveren(boek) {
    alert("U heeft " + boek + " gereserveerd")
}

function open_ebook(boek) {
    let boeken = document.getElementById("boeken_sectie");
    let iframe_container = document.getElementById("iframe-container");
    let back = document.getElementById("back-button");

    boeken.style.display = "none";
    iframe_container.style.display = "block";
    back.style.display = "block";

    const iframe = document.getElementById("book-iframe");
    iframe.src = "books/" + boek
}

function showBooks() {
    document.getElementById("boeken_sectie").style.display = "grid";
    document.getElementById("iframe-container").style.display = "none";
    document.getElementById("back-button").style.display = "none";
}