let numSec = Math.floor(Math.random()*10) + 1;
console.log(numSec);

let acerto = document.getElementById("acerto")
let erro = document.getElementById("erro")
let load = document.getElementById("load")

function start() {

document.getElementById("batata").innerText = "Aguardando resultado...";
document.getElementById("cabra").src = "https://media.tenor.com/VPCvs0KGUW8AAAAM/kermit-the-frog-kermit.gif";
load.currenteTime = 0;
load.play();

setTimeout(verificarResultado, 2000);

}

function verificarResultado(){

let palpite = parseInt(document.getElementById("chute").value); 

if(numSec == palpite){
    document.getElementById("batata").innerText = "acertou impressionante";
    document.getElementById("cabra").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCj4VkrT2-SVGAAc5ccSAMUFvbO1m41WW6Eg&s";
    acerto.currentTime = 0;
    acerto.play();
} else {
    document.getElementById("batata").innerText = "erro";
    document.getElementById("cabra").src = "https://thumbs.dreamstime.com/b/loser-88065765.jpg";
    erro.currentTime = 0;
    erro.play();
}
}

function reset() {
    window.location.reload();
}