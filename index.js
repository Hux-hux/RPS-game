function getRandomNum() {
    return Math.floor(Math.random() * 3);
}

function getCompChoice() {
    let num = getRandomNum();

    if(num == 0) {
        return 'Rock';
    } else if(num == 1) {
        return 'Paper';
    } else {
        return 'Scissors';
    }
}
console.log(getCompChoice());