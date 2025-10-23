function reverseString(str) {
    //  Base case: if string length is 1, return the string
    if (str.length === 1) {
        return str;
    }

    // Recursive case:
    // Take the last character + recursively call on the rest of the string
    return str[str.length - 1] + reverseString(str.slice(0, -1));
}

// 💻 Test the function
console.log(reverseString("hello"));      // "olleh"
console.log(reverseString("recursion"));  // "noisrucer"
console.log(reverseString("a"));          // "a"
