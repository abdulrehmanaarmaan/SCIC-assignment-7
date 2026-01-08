// Check for Palindrome

const isPalindrome = string => {

    const reversedString = string.split('').reverse().join('');

    if (string.toLowerCase() === reversedString.toLowerCase()) {
        return true
    }
    else {
        return false
    }

}

// console.log(isPalindrome("madam"))

// console.log(isPalindrome("hello"))