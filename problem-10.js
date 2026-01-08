// PingPong Challenge

const returnTillTwenty = () => {

    let number = 1;

    let numbers = [];

    while (number <= 20) {
        if (number % 3 === 0 && number % 5 === 0) {
            numbers.push("PingPong")
        }

        else if (number % 3 === 0 && number % 5 !== 0) {
            numbers.push("Ping")
        }

        else if (number % 3 !== 0 && number % 5 === 0) {
            numbers.push("Pong")
        }

        else {
            numbers.push(number)
        }

        number = number + 1
    }

    return numbers.join(', ');
}

// console.log(returnTillTwenty())