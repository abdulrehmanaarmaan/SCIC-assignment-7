// Remove Duplicates from an Array

const removeDuplicates = numbers => {

    const uniqueNumbers = new Set(numbers)

    return [...uniqueNumbers]
}

// console.log(removeDuplicates([1, 2, 2, 3, 4, 4]))