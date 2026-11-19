const button = document.getElementById('addButton');
const input = document.getElementById('HumanityInput');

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
        rollaverage = Math.ceil((2+ roll1 +roll2+ roll3)/4);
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
        rollaverage = Math.ceil((3+ roll1 +roll2+ roll3)/4);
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
        rollaverage = Math.ceil((7+ roll1 +roll2+ roll3)/4);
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
        rollaverage = Math.ceil((14+ roll1 +roll2+ roll3)/4);
        console.log("average: " + rollaverage)
    }
});
