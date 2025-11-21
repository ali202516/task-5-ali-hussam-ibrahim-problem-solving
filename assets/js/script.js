// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"
{
    let inWord = "javascript";
    let reversedInWord = "";
    for (let i = inWord.length - 1; i >= 0; i--) {
        reversedInWord = reversedInWord + inWord[i];
    }
    console.log(reversedInWord);
}

















// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false
{
    let wordd = "maddam";
    let t = "true";
    for (let i = 0; i < wordd.length / 2; i++) {
        if (wordd[i] != wordd[wordd.length - 1 - i])
            t = "false";
        break;
    }
    console.log(t);
/////////////////////////////////////////
    let worddd = "hello";
    let te = "true";
    for (let i = 0; i < worddd.length / 2; i++) {
        if (worddd[i] != worddd[worddd.length - 1 - i])
            te = "false";
        break;
    }
    console.log(te);


}













// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9
{
    let numbers = [1, 5, 3, 9, 2];
    maxNum = 0;
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] > maxNum) {
            maxNum = numbers[i];
        }
    }
    console.log(maxNum);
}















// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120
{
    let n = 5;
    factorialN = 1;
    for (let i = n; i > 0; i--) {
        factorialN *= i;
    }
    console.log(factorialN);
}

















// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)
{
    let m = 7;
    ifPrime = "true";
    for (let i = 2; i < m; i++) {
        if (m % i == 0) {
            ifPrime = "false";
            break;
        }

    }
    console.log(ifPrime);


    let z = 10;
    ifPrimee = "true";
    for (let i = 2; i < z; i++) {
        if (m % i == 0) {
            ifPrimee = "false";
            break;
        }

    }
    console.log(ifPrimee);

}

















// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]

{
    let arrNum = [1, 2, 2, 3, 4, 4, 5];
    let uniqArr = [];
    for (let i = 0; i < arrNum.length; i++) {
        let isReap = false;
        for (let j = 0; j < uniqArr.length; j++) {
            if (arrNum[i] == uniqArr[j]) {
                isReap = true;
                break;
            }
        }
        if (!isReap) {
            uniqArr[uniqArr.length] = arrNum[i]
        }

    }
    console.log(uniqArr);

}


















// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55


{
    let arrNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18, 19, 20];
    let misNum = 0;
    for (let i = 0; i < arrNums.length - 1; i++) {
        if (arrNums[i + 1] != arrNums[i] + 1) {
            misNum = arrNums[i] + 1;
            break;
        }

    }
    console.log(misNum);


}

















// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"



let str = "hello world from javascript";
let result = "";
let start = true;

let smallLetter = "abcdefghijklmnopqrstuvwxyz";
let bigLetter = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (ch === " ") {
        result += ch;
        start = true;
        continue;
    }

    if (start) {
        for (let j = 0; j < smallLetter.length; j++) {
            if (ch === smallLetter[j]) {
                ch = bigLetter[j];
                break;
            }
        }
        start = false;
    }
    result += ch;
}
console.log(result);
















// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false


{
    let string1 = "listen";
    let string2 = "silent";

    let result = true;

    if (string1.length !== string2.length) {
        result = false;
    } else {

        for (let i = 0; i < string1.length; i++) {

            let char1 = string1[i];
            let count1 = 0;
            let count2 = 0;

            for (let a = 0; a < string1.length; a++) {
                if (string1[a] === char1) {
                    count1++;
                }
            }

            for (let b = 0; b < string2.length; b++) {
                if (string2[b] === char1) {
                    count2++;
                }
            }

            if (count1 !== count2) {
                result = false;
                break;
            }
        }
    }

    console.log(result);
//////////////////////////////////////////////////////////////

    let string11 = "hello";
    let string22 = "world";

    let resultt = true;

    if (string11.length !== string22.length) {
        resultt = false;
    } else {

        for (let i = 0; i < string11.length; i++) {

            let char1 = string11[i];
            let count1 = 0;
            let count2 = 0;

            for (let a = 0; a < string11.length; a++) {
                if (string11[a] === char1) {
                    count1++;
                }
            }

            for (let b = 0; b < string22.length; b++) {
                if (string22[b] === char1) {
                    count2++;
                }
            }

            if (count1 !== count2) {
                resultt = false;
                break;
            }
        }
    }

    console.log(resultt);
}

















// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]
{

    let arrNumss = [1, 2, 3, 4, 5, 6, 7];
    let s = 3;

    let outPut1 = [];
    let currentArr = [];

    let ci = 0;
    let oi = 0;

    for (let i = 0; i < arrNumss.length; i++) {
        currentArr[ci] = arrNumss[i];
        ci++;

        if (ci === s || i === arrNumss.length - 1) {
            let chunk = [];
            for (let j = 0; j < ci; j++) {
                chunk[j] = currentArr[j];
            }

            outPut1[oi] = chunk;
            oi++;

            currentArr = [];
            ci = 0;
        }
    }

    console.log(outPut1);
}
















// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]





{

    let arr = [10, 5, 2, 7, 8, 3];
    let target = 10;

    let foundA = null;
    let foundB = null;

    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] === target) {
                foundA = arr[i];
                foundB = arr[j];
                i = arr.length;
                break;
            }
        }
    }

    if (foundA !== null) {
        console.log(foundA, foundB);
    } else {
        console.log("No Pair Found");
    }

}











// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]

{

    let arr = [1, 2, 3, 4, 5];
    let n = 2;

    let len = arr.length;
    let temp = [];
    let index = 0;

    for (let i = n; i < len; i++) {
        temp[index] = arr[i];
        index++;
    }

    for (let i = 0; i < n; i++) {
        temp[index] = arr[i];
        index++;
    }

    for (let i = 0; i < len; i++) {
        arr[i] = temp[i];
    }

    console.log(arr);

}














// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]





{

    let a = [1, 2, 3, 4];
    let b = [3, 4, 5, 6];
    let res = [];

    for (let i = 0; i < a.length; i++) {
        for (let j = 0; j < b.length; j++) {
            if (a[i] === b[j]) {
                let found = false;
                for (let k = 0; k < res.length; k++) {
                    if (res[k] === a[i]) { found = true; break; }
                }
                if (!found) {
                    res[res.length] = a[i];
                }
                break;
            }
        }
    }

    console.log(res);


}














// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }

{

    let str = "hello";
    let freqMap = {};

    for (let i = 0; i < str.length; i++) {
        let char = str[i];
        freqMap[char] = (freqMap[char] || 0) + 1;
    }

    console.log(freqMap);

}











// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]






{


    let input = [1, [2, 3], [4, [5, 6]]];
    let result = [];

    for (let i = 0; i < input.length; i++) {
        let current = input[i];
        if (current.length) {
            for (let j = 0; j < current.length; j++) {
                if (current[j].length) {
                    for (let k = 0; k < current[j].length; k++) {
                        result[result.length] = current[j][k];
                    }
                } else {
                    result[result.length] = current[j];
                }
            }
        } else {
            result[result.length] = current;
        }
    }

    console.log(result);


}












// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"





{
    let sentence = "The quick brown fox jumped over the lazy dog";
    let longestWord = "";
    let currentWord = "";
    let maxLength = 0;

    for (let i = 0; i < sentence.length; i++) {
        let char = sentence[i];
        if (char === " " || i === sentence.length - 1) {
            if (currentWord.length > maxLength) {
                longestWord = currentWord;
                maxLength = currentWord.length;
            }
            currentWord = "";
        } else {
            currentWord += char;
        }
    }

    console.log(longestWord);


}














// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'






{

    let arr = [1, 2, 3, 2, 2, 4, 5, 2];

    let frequency = {};

    for (let i = 0; i < arr.length; i++) {
        let element = arr[i];
        if (frequency[element]) {
            frequency[element]++;
        } else {
            frequency[element] = 1;
        }
    }

    let maxFrequency = 0;
    let mostFrequentElement = null;

    for (let key in frequency) {
        if (frequency[key] > maxFrequency) {
            maxFrequency = frequency[key];
            mostFrequentElement = key;
        }
    }

    console.log(mostFrequentElement);


    // letters

    let letters = ['a', 'b', 'c', 'a', 'b', 'a'];

    let counts = {};

    for (let i = 0; i < letters.length; i++) {
        let item = letters[i];
        if (counts[item]) {
            counts[item]++;
        } else {
            counts[item] = 1;
        }
    }

    let highestCount = 0;
    let mostCommonItem = null;

    for (let key in counts) {
        if (counts[key] > highestCount) {
            highestCount = counts[key];
            mostCommonItem = key;
        }
    }

    console.log(mostCommonItem);



}













// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)








{

    let array = [
        { name: "Alice", age: 30 },
        { name: "Bob", age: 25 },
        { name: "Charlie", age: 35 }
    ];

    for (let i = 0; i < array.length - 1; i++) {
        for (let j = 0; j < array.length - 1 - i; j++) {
            if (array[j].age > array[j + 1].age) {
                let temp = array[j];
                array[j] = array[j + 1];
                array[j + 1] = temp;
            }
        }
    }

    console.log(array);



}











// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)






{

    let str = "swiss";
    let found = null;

    for (let i = 0; i < str.length; i++) {
        let isUnique = true;
        for (let j = 0; j < str.length; j++) {
            if (i !== j && str[i] === str[j]) {
                isUnique = false;
                break;
            }
        }
        if (isUnique) {
            found = str[i];
            break;
        }
    }

    console.log(found);



    let inputStr = "aabbcc";
    let result = null;

    for (let i = 0; i < inputStr.length; i++) {
        let isDistinct = true;
        for (let j = 0; j < inputStr.length; j++) {
            if (i !== j && inputStr[i] === inputStr[j]) {
                isDistinct = false;
                break;
            }
        }
        if (isDistinct) {
            result = inputStr[i];
            break;
        }
    }

    console.log(result);

}












// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]
{

    let array1 = [1, 2, 3];
    let array2 = [3, 4, 5];
    let resultArray = [];

    for (let i = 0; i < array1.length; i++) {
        let isFound = false;
        for (let j = 0; j < array2.length; j++) {
            if (array1[i] === array2[j]) {
                isFound = true;
                break;
            }
        }
        if (!isFound) {
            resultArray[resultArray.length] = array1[i];
        }
    }

    for (let i = 0; i < array2.length; i++) {
        let isFound = false;
        for (let j = 0; j < array1.length; j++) {
            if (array2[i] === array1[j]) {
                isFound = true;
                break;
            }
        }
        if (!isFound) {
            resultArray[resultArray.length] = array2[i];
        }
    }

    console.log(resultArray);


}
