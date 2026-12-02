const button = document.getElementById('addButton');
const input = document.getElementById('HumanityInput');
const result1 = document.getElementById('Roll1');
const result2 = document.getElementById('Roll2');
const result3 = document.getElementById('Roll3');
const average = document.getElementById('Humanityloss');
function rollDice (count, sides = 6) {
    const rolls = [];
    let total = 0;

    for (let i = 0; i < count; i++) {
        const roll = Math.floor(Math.random() * sides) +1;
        total += roll;
    }

    return total;
}

const totalWaterDisplay = document.getElementById('Humanityloss');

button.addEventListener('click', () => {

    if (input.value == 2) {
        console.log('2');
        roll1 = Math.ceil((rollDice(1, 6)/2));
        console.log(roll1);
        roll2 = Math.ceil((rollDice(1, 6)/2));
        console.log(roll2)
        roll3 = Math.ceil((rollDice(1, 6)/2));
        console.log(roll3)
        rollaverage = Math.ceil((roll1 +roll2+ roll3)/3);
        console.log("average: " + rollaverage)
    } 
    if (input.value == 3) {
        console.log('3');
        roll1 = (rollDice(1, 6));
        console.log(roll1);
        roll2 = (rollDice(1, 6));
        console.log(roll2)
        roll3 = (rollDice(1, 6));
        console.log(roll3)
        rollaverage = Math.ceil((roll1 +roll2+ roll3)/3);
        console.log("average: " + rollaverage)
    }
    if (input.value == 7){
        console.log('7');
        roll1 = (rollDice(2, 6));
        console.log(roll1);
        roll2 = (rollDice(2, 6));
        console.log(roll2)
        roll3 = (rollDice(2, 6));
        console.log(roll3)
        rollaverage = Math.ceil((roll1 +roll2+ roll3)/3);
        console.log("average: " + rollaverage)
    }
    if (input.value == 14){
        console.log('14');
        roll1 = (rollDice(4, 6));
        console.log(roll1);
        roll2 = (rollDice(4, 6));
        console.log(roll2)
        roll3 = (rollDice(4, 6));
        console.log(roll3)
        rollaverage = Math.ceil((roll1 +roll2+ roll3)/3);
        console.log("average: " + rollaverage)
    }
    result1.textContent = ("Roll 1: " + roll1);
    result2.textContent = ("Roll 2: " + roll2);
    result3.textContent = ("Roll 3: " + roll3);
    average.textContent = ("Estimated Humanity Loss: " + rollaverage);

});

