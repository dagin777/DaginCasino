let slot1 = document.getElementById("slot1")
let slot2 = document.getElementById("slot2")
let slot3 = document.getElementById("slot3")
let title = document.getElementById("title")
let startBtn = document.getElementById("startBtn")
let random1 = Math.floor(Math.random() * 1000) + 1
let random2 = Math.floor(Math.random() * 1000) + 1
let random3 = Math.floor(Math.random() * 1000) + 1
let frog = document.getElementById("frog")
startBtn.addEventListener("click", function() {
    random1 = Math.floor(Math.random() * 1000) + 1
    random2 = Math.floor(Math.random() * 1000) + 1
    random3 = Math.floor(Math.random() * 1000) + 1
    if (random1 == 1000) {
        slot1.textContent = "7"
    } else if (random1 >= 900){
        slot1.textContent = "🍒"
    } else if (random1 >= 750){
        slot1.textContent = "💎"
    } else {
        slot1.textContent = "✖"
    }
    if (random2 == 1000) {
        slot2.textContent = "7"
    } else if (random2 >= 900){
        slot2.textContent = "🍒"
    } else if (random2 >= 750){
        slot2.textContent = "💎"
    } else {
        slot2.textContent = "✖"
    }
    if (random3 == 1000) {
        slot3.textContent = "7"
    } else if (random3 >= 750){
        slot3.textContent = "🍒"
    } else if (random3 >= 500){
        slot3.textContent = "💎"
    } else {
        slot3.textContent = "✖"
    }
    if (
        slot1.textContent === slot2.textContent &&
        slot2.textContent === slot3.textContent
    ) {
        if (slot1.textContent == "✖") {
            title.textContent = "You lost!"
        } else {
            title.textContent = "You won!"
            frog.play()
        }
    } else {
        title.textContent = "You lost!"
    }
})
