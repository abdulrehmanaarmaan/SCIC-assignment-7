// Count Vowels in a String

const countVowels = string => {

    const vowels = "aeiou";
    const vowelsUpperCased = "AEOIU";

    let total = 0;

    for (characters of string) {
        if (vowels.includes(characters) || vowelsUpperCased.includes(characters)) {

            total = total + 1;
        }
    }

    return total
}

// console.log(countVowels("programming"))