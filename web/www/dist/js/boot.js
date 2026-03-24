// ============================
// NOT VIBECODED WITH AI SLOP
// Made by: IdealBEHH
// Bootstrap script
// ============================
let direct;
let boot = localStorage.getItem("BonziWORLD") == null;
if (boot) {
    localStorage.setItem("BonziWORLD", "setup");
    direct = "../../setup.html";
} else {
    direct = "../../chat.html";
}
let timeOut = Math.floor(Math.random() * 10000);
setTimeout(() => {
        window.location.href = direct;
}, timeOut);