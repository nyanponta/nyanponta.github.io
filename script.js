/* =========================
   スマートフォン用メニュー
========================= */

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function() {

    const isOpen = navigation.classList.toggle("open");

    menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuButton.textContent = isOpen ? "×" : "☰";

});


/* メニューを選択したら閉じる */

navigation.querySelectorAll("a").forEach(function(link) {

    link.addEventListener("click", function() {

        navigation.classList.remove("open");

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        menuButton.textContent = "☰";

    });

});


/* =========================
   コピーライトの年号
========================= */

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();