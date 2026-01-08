// Capitalize First Letter of Each Word

const capitalizeFirstLetter = string => {

    const words = string.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1));

    const modifiedString = words.join(' ');
    return modifiedString;
}

// console.log(capitalizeFirstLetter("hello world"))