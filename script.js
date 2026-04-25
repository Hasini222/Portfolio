/* Typing animation */
const text = "Haseni G";
let i = 0;

function typeEffect() {
    if (i < text.length) {
        document.getElementById("name").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeEffect, 120);
    }
}

window.onload = typeEffect;

/* Contact message */
function showMessage() {
    document.getElementById("msg").innerText = "Message sent successfully!";
}