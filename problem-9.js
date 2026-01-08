// Find the Factorial of a Number

const findFactorial = number => {

    let number1 = 1;

    let number2 = 1;

    while (number1 <= number) {

        number2 = number2 * (number1)

        number1 = number1 + 1;
    }

    return number2;
}

// console.log(findFactorial(5))