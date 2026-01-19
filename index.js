
window.onload=function(){
    
let RollBtn = document.getElementById("DiceRoll-Btn")
RollBtn.addEventListener("click", function(){
    
// on click, generates and displays a random number on the dice

    let numberEl = document.getElementById("number-el")
    let number = Math.floor(Math.random()*20 + 1 )
    numberEl.textContent = number;

// if statements to set the color of the dice number

    if (number <= 5){
        numberEl.style.color = "darkred";
    }else if (number <= 10) {
        numberEl.style.color = "darkorange";
    }else if (number <= 15) {
        numberEl.style.color = "yellow";
    }else if (number <= 19) {
        numberEl.style.color = "green";
    }else {
        numberEl.style.color = "lightblue";
    }

// when clicked, plays a dice roll sound 

    let sound = new Audio('dice-95077.mp3')
    sound.play()

})
    
}
