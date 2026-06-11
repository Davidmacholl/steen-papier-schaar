
// V1 - Elementen ophalen met querySelector
const humanBox = document.querySelector("#human-box");
const computerBox = document.querySelector("#computer-box");
const resultOutput = document.querySelector("#result");
const streakMelding = document.querySelector("#streak-melding");
const scoreWin = document.querySelector("#score-win");
const scoreDraw = document.querySelector("#score-draw");
const scoreLoss = document.querySelector("#score-loss");

// V1 - Variabelen voor de keuzes
let humanChoice = "";
let computerChoice = "";

// V2 - Extra variabelen voor scoreboard en streak
let wins = 0;
let draws = 0;
let losses = 0;
let streak = 0;

// V2 - querySelectorAll: alle knoppen in 1 keer, 1 event handler
const btns = document.querySelectorAll("button");

btns.forEach(function (btn) {
    btn.addEventListener("click", function (event) {
        humanChoice = event.target.id;
        computerChoice = genereerComputerKeuze();

        humanBox.innerHTML = "<img src='" + humanChoice + ".png' style='width:100%;height:100%;object-fit:contain;'>";
        computerBox.innerHTML = "<img src='" + computerChoice + ".png' style='width:100%;height:100%;object-fit:contain;'>";
        humanBox.className = "keuze-box actief";
        computerBox.className = "keuze-box actief";

        bepaalWinnaar(humanChoice, computerChoice);
    });
});

/**
 * Genereert een willekeurige keuze voor de computer.
 * V1 gebruikte if-statements, V2 gebruikt switch.
 */
function genereerComputerKeuze() {
    const randomNumber = Math.floor(Math.random() * 3) + 1;

    switch (randomNumber) {
        case 1: return "steen";
        case 2: return "schaar";
        case 3: return "papier";
    }
}

/**
 * Bepaalt de winnaar en werkt de score bij.
 * @param {string} human    - keuze van de speler
 * @param {string} computer - keuze van de computer
 */
function bepaalWinnaar(human, computer) {
    if (human === computer) {
        toonResultaat("Gelijkspel!", "gelijkspel");
        draws++;
        streak = 0;
        scoreDraw.innerHTML = draws;
        streakMelding.style.display = "none";
        return;
    }

    switch (human + "_" + computer) {
        case "steen_schaar":
        case "schaar_papier":
        case "papier_steen":
            toonResultaat("Jij wint! " + uitlegWinnaar(human, computer), "gewonnen");
            wins++;
            streak++;
            scoreWin.innerHTML = wins;
            break;

        default:
            toonResultaat("Computer wint! " + uitlegWinnaar(computer, human), "verloren");
            losses++;
            streak = 0;
            scoreLoss.innerHTML = losses;
            break;
    }

    if (streak >= 2) {
        streakMelding.style.display = "block";
        streakMelding.innerHTML = "Je bent op een streak van " + streak + " wins!";
    } else {
        streakMelding.style.display = "none";
    }
}

/**
 * Geeft een zin terug die uitlegt wie wint.
 * @param {string} winnaar   - de winnende keuze
 * @param {string} verliezer - de verliezende keuze
 */
function uitlegWinnaar(winnaar, verliezer) {
    return winnaar.charAt(0).toUpperCase() + winnaar.slice(1) + " verslaat " + verliezer + ".";
}

/**
 * Toont de uitkomst met de juiste kleur.
 * @param {string} tekst  - de tekst om te tonen
 * @param {string} klasse - "gewonnen", "verloren" of "gelijkspel"
 */
function toonResultaat(tekst, klasse) {
    resultOutput.innerHTML = tekst;
    resultOutput.className = "uitkomst " + klasse;
}