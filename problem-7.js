// Find Even Numbers in an Array

const findEvenNumbers = numbers => {

    const evenNumbers = numbers.filter(number => number % 2 === 0);
    return evenNumbers;
}

// console.log(findEvenNumbers([1, 2, 3, 4, 5, 6]))