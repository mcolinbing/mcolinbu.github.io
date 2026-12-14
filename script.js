let count = 0;
function petCat() {
    count = count + 1;

if (count ===1)  {
document.getElementById("cat").src = "cat2.svg";
document.getElementById("message").textContent = "Hehe!";
document.getElementById("hearts").textContent = "♥ ♡ ♡";

} else if (count === 2) {

    document.getElementById("cat").src = "cat3.svg";
    document.getElementById("message").textContent = "I love you!";
    document.getElementById("hearts").textContent = "♥ ♥ ♡";

} else if (count === 3) {
document.getElementById("cat").src = "cat4.svg";
    document.getElementById("message").textContent = "Maximum kawaii!";
    document.getElementById("hearts").textContent = "♥ ♥ ♥ ";
} else {
    count = 0;

    document.getElementById("cat").src = "cat1.svg";
    document.getElementById("message").textContent = "Pet me!";
    document.getElementById("hearts").textContent = "♡ ♡ ♡ ";
}

}