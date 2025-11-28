let form = document.getElementById("form");
let tailleInput = document.getElementById("cm");
let poidsInput = document.getElementById("kg");
let result = document.getElementById("result"); 

form.addEventListener("submit", function (event) {
    event.preventDefault();
    imcCalc();
});

function imcCalc() {
    let taille = parseFloat(tailleInput.value);
    let poids = parseFloat(poidsInput.value);

    if (!taille || !poids || taille <= 0 || poids <= 0) {
        resultDiv.textContent = "Taille & (ou) poids invalid";
    }

    let tailleM = taille /100;

    const imc = poids / (tailleM * tailleM);
    const imcRounded = imc.toFixed(2);

    let category = "";
    if (imc < 18.5) {
        category = "Sous poid";
    } else if (imc >= 18.5 && imc < 25) {
        category = "Poid normal";
    } else if (imc >=25 &&imc < 30) {
        category = "Sur poid";
    } else {
        category = "Obese";
    }

    resultDiv.textContent = `Votre IMC est ${imcRounded} (${category})`;
}

calculateBtn.addEventListener("click", imcCalc);

tailleInput.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        imcCalc();
    }
});

poidsInput.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        imcCalc();
    }
});

