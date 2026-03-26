// a function that returns the sum of two numbers

/* CASUAL:
- Prompt the user to input two numbers
- Check whether the numbers can be added using mathematical operations
- Add the numbers together
- Return the output

FORMAL:
START
GET number1
GET number2
newNumber = number1 + number2
PRINT newNumber



// a function that takes an array of strings, and returns a string that is all those strings concatenated together

CASUAL:
- Take array of strings
- Create an empty string
- Iterate through the array of strings
- On each iteration, concatenate the array element to the empty string

FORMAL:
START
GET array of strings
SET newString = empty string
SET iterator = 0 (assume zero indexing)
WHILE iterator < length of array
    READ element from array with index number equal to the iterator
    Concatenate the read elemnt to newString
    SET iterator = iterator + 1
PRINT newString
END


/* a method that takes an array of integers, and returns a new array with every other element from the original array, 
starting with the first element. 
For instance: */ everyOther([1,4,7,2,5]); // => [1,7,5]

/* CASUAL
- loop through the array, starting from the first element (assuming zero indexing)
- on every iteration, add the respective array element to a new array
- incrementing by 2 to skip over every other element

FORMAL:
SET iterator = 0 (assume zero indexing)
SET newArray = empty array
WHILE iterator < length array 
    READ element from array with index number equal to the iterator
    Append the read element to newArray
    SET iterator = iterator + 2
END




/* a function that determines the index of the 3rd occurrence of a given character in a string. 
For instance, if the given character is 'x' and the string is 'axbxcdxex', 
the function should return 6 (the index of the 3rd 'x'). 
If the given character does not occur at least 3 times, return null. */

/* CASUAL
- Take a string as input
- Take a reference character as input
- Create a counter variable and set it to 0
- Check that the input is a string and a character
- Iterate through the characters in the string
- On each iteration, compare the character at that position in the string against the reference character
- If the character at that position equals the reference character, increase the counter by 1
- When the counter reaches 3, return the index of the string character at the current iteration

FORMAL
GET string
GET referenceChar
SET counter = 0
SET iterator = 0 (assume zero-based indexing)
WHILE iterator < length of string
    IF string character at the index position equal to the value of iterator = referenceCHar
        counter = counter + 1
    IF counter = 3
        RETURN iterator
    Iterator = iterator + 1
RETURN null
END



/* a function that takes two arrays of numbers and returns the result of merging the arrays. 
The elements of the first array should become the elements at the even indexes of the returned array, 
while the elements of the second array should become the elements at the odd indexes. 
For instance:
*/ merge([1, 2, 3], [4, 5, 6]); // => [1, 4, 2, 5, 3, 6]

/* CASUAL
- Take two arrays as inputs
- Create an empty array called mergedArray
- Create a variable called iterator and set it equal to 0 (assume zero-based indexing)
- Create a variable called indexNew and set it equal to 0
- Iterate through the first array
    At every iteration, take the element at the current position
    Append the current element to the new array at the position equal to indexNew
    Increment the iterator variable by 1
    Increment the indexNew variable by 2
- Set the newIndex variabe to 1
- Iterate through the second array using the same approach as above
- Return the mergedArray

FORMAL
START
GET array1 = first array
GET array2 = second array
SET mergedArray = empty array
SET iterator = 0
SET indexNewArray = 0
WHILE iterator < length of array1
    Append the element in array1 at position equal to iterator to mergedArray at position equal to indexNewArray
    iterator = iterator + 1
    indexNewArray = indexNewArray + 2
SET indexNewArray = 1
SET iterator = 0
WHILE iterator < length of array2
    Append the element in array2 at position equal to iterator to mergedArray at position equal to indexNewArray
    iterator = iterator + 1
    indexNewArray = indexNewArray + 2
RETURN mergedArray
END