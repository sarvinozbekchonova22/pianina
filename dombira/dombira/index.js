document.addEventListener("keypress",klaviaturaBosildi);

function klaviaturaBosildi(event){
    let pressedKey = event.key;
    pressedKey = pressedKey.toLowerCase();
    switch (pressedKey) {
        case "w":
            kuyla("tom-1");
            break;
        case "a":
            kuyla("tom-2");
            break;
        case "s":
            kuyla("tom-3");
            break;
        case "d":
            kuyla("tom-4");
            break;
        case "j":
            kuyla("kick-bass");
            break;
        case "k":
            kuyla("kick-bass");
            break;
        case "l":
            kuyla("snare");
            animatsiya()
            break;
    }
}

function kuyla(key) {
    let w = new Audio(`sounds/${key}.mp3`);
    w.play();
}