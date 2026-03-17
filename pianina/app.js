document.addEventListener("keypress",klaviaturaBosildi);

function klaviaturaBosildi(event) {
    console.log(event.key);
    let pressedKey = event.key.toLowerCase();
    switch (pressedKey) {
        case "e":
            playPiano("e");
            addAnimation("e");
            break;
        case "i":
            playPiano("i");
            addAnimation("i");
            break;
        case "o":
            playPiano("o");
            addAnimation("o");
            break;
        case "p":
            playPiano("p");
            addAnimation("p");
            break;
        case "q":
            playPiano("q");
            addAnimation("q");
            break;
        case "r":
            playPiano("r");
            addAnimation("r");
            break;
        case "t":
            playPiano("t");
            addAnimation("t");
            break;
        case "u":
            playPiano("u");
         addAnimation("u");
            break;
        case "w":
            playPiano("w");
            addAnimation("w");
            break;
        case "y":
            playPiano("y");
            addAnimation("y");
            break;
    }
}

function playPiano(pressedKey) {
    pressedKey = pressedKey.toUpperCase();
    let sound = new Audio(`sounds/${pressedKey}.mp3`);
    sound.play();
}

function addAnimation(pressedKey) {
    document.querySelector(`.${pressedKey}`).classList.add(`pressed`);
    setInterval(removePassed,200);
    function removePassed(){
        document.querySelector(`.${pressedKey}`).classList.remove("remove");
    }
}