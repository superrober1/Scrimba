let homeEL= document.getElementById("scoreHome");
let home = 0;

document.getElementById("masUnoh").addEventListener("click",suma1);
document.getElementById("masDosh").addEventListener("click",suma2);
document.getElementById("masTresh").addEventListener("click",suma3);

function suma1() {
    home += 1;
    homeEL.textContent=home;
}

function suma2() {
    home += 2;
    homeEL.textContent=home;
}

function suma3() {
    home += 3;
    homeEL.textContent=home;
}


let guestEL= document.getElementById("scoreGuest");
let guest = 0;

document.getElementById("masUnog").addEventListener("click",sumag1);
document.getElementById("masDosg").addEventListener("click",sumag2);
document.getElementById("masTresg").addEventListener("click",sumag3);

function sumag1() {
    guest += 1;
    guestEL.textContent=guest;
}

function sumag2() {
    guest += 2;
    guestEL.textContent=guest;
}

function sumag3() {
    guest += 3;
    guestEL.textContent=guest;
}