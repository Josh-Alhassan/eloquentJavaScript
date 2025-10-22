// Chapter 4 - Data Structures: Objects and Arrays

/**
 * Objects allows us to group values - including other objects together to build more complex structures.
 * 
 * To work with chunk of digital data, we'll need to have a way to represent it in machine's memory.
 * 
 * Data structures are the way we store and organize data in a computer. 
 * 
 * Arrays is a data type specifically for storing sequences of values, written as list of values between square brackets.
 */

console.log([1, 2, 3, 4, 5])
let listOfNumbers = [2, 3, 4, 5, 7, 11]
console.log(listOfNumbers)
console.log(listOfNumbers[2])
console.log(listOfNumbers[0])
console.log(listOfNumbers[2 - 1])

/**
 * The notation for getting at a specific element in the array is called `array indexing`. It uses square brackets.
 * 
 * Array indexing is zero-based, meaning that the first element is at index 0, the second is at index 1, and so on. 
 * 
 * Zero-based counting has a long tradition in technology and is used in many other programming languages, and in certain ways makes a lot of sense.
 */

/**
 * ** Properties **
 * 
 * Arrays are also objects, and as such have properties and methods.
 * 
 * Almost all JavaScript values have properties. The exception are null and undefined. You will get an error if you try.
 * 
 * Two main ways to access properties are dot notation and square bracket notation.
 * 
 * The difference in how they work is that when using square bracket notation, the property name can be a variable or an expression that is evaluated and converted to strings. But dot notation requires a literal property name.
 * 
 * The `length` property of an array tells us how many element it has.
 */
console.log("length" in listOfNumbers)
console.log(listOfNumbers.length)
console.log("toString" in listOfNumbers)
console.log(listOfNumbers.toString())

/**
 * ** Methods **
 * 
 * Methods are functions that are stored as properties of an object. Both strings and array objects have a number of properties that hold function values
 */
console.log("\n Methods")
let doh = "Doh";
console.log(typeof doh.toUpperCase);

console.log(doh.toUpperCase());

/**
 * Properties that contain functions are generally called `methods` of the value they belong to.
 */

let sequence = [1, 2, 3];
console.log(sequence.push(4));
console.log(sequence.push(5));
console.log(sequence);
console.log(sequence.pop());
console.log(sequence);

/**
 * The push method adds values ot the end of an array, and the pop method does the opposite, removing the last value and returning it.
 * 
 * A stack, in programming, is a data structure that allows you to push values into it and pop them out again in the opposite order, so that the last value you push is the first one to pop out. This is exactly what the push and pop methods do for arrays.
 */

/**
 * ** Objects **
 * Values of the `type` object are arbitrary collections of properties. One way to create an object is by using curly braces as an expression.
 */
console.log("\n Objects")
let day1 = {
    squirrel: false,
    events: ["work", "touched tree", "pizza", "running", "television"]
}
console.log(day1.squirrel)
console.log(day1.wolf);
day1.wolf = false;
console.log(day1.wolf);
console.log("events" in day1);
console.log("toString" in day1);

/**
 * The `in` operator can be used to test if an object has a property with a given name.
 * 
 * Properties whose names aren't valid binding or variable names or aren't valid numbers have to be quoted.
 */

let descriptions = {
    work: "Went to work",
    "touched tree": "Touched a tree",
    1: "one"
}
console.log(descriptions.work)
console.log(descriptions[1])
console.log(descriptions["touched tree"])

/**
 * Curly braces have two meanings in JavaScript. At the start of a statement, they start a block of statements. In any other context, they describe an object.
 * 
 * Reading property that doesn't exist will give you the value `undefined`. It is possible to assign a value to a property expression with the = operator. This will replace the property's value if it already existed or create a new property on the object.
 * 
 * The delete operator is a unary operator that, when applied to an object, will remove the named property from the object. Not a common thing to do anyways, but possible.
 */

let anObject = { left: 1, right: 2 };
console.log(anObject.left)
delete anObject.left;
console.log(anObject.left);
console.log("left" in anObject);
console.log("right" in anObject);

/**
 * To find out what properties an object has, you can use the `Object.keys` function. You give it an object, and it returns an array of strings - the object's property names.
 */

console.log(Object.keys({ x: 0, y: 0, z: 2 }));

/**
 * There's an Object.assign function that copies all properties from one object into another.
 */
let objectA = { a: 1, b: 2 };
Object.assign(objectA, { b: 3, c: 4 });
console.log(objectA);

/**
 * Arrays, then, are just a kind of object specialized for storing sequences of values. If you evaluate `typeof []`, it produces "object".
 */

let journal = [
    { events: ["work", "touched tree", "pizza", "running", "television"], squirrel: false },
    { events: ["work", "ice cream", "cauliflower", "lasagna", "touched tree", "brushed teeth"], squirrel: false },
    { events: ["weekend", "cycling", "break", "peanuts", "beer"], squirrel: true },
    { events: ["work", "ice cream", "cauliflower", "lasagna", "touched tree", "brushed teeth"], squirrel: false },
    { events: ["weekend", "cycling", "break", "peanuts", "beer"], squirrel: true },
    { events: ["work", "pizza", "work", "touched tree", "brushed teeth", "touched tree"], squirrel: false },
    { events: ["work", "ice cream", "cauliflower", "lasagna", "touched tree", "brushed teeth"], squirrel: false },
    { events: ["weekend", "peanuts", "beer"], squirrel: true },
    { events: ["work", "pizza", "work", "touched tree", "brushed teeth", "touched tree"], squirrel: false },
    { events: ["work", "ice cream", "cauliflower", "lasagna", "touched tree", "brushed teeth"], squirrel: false },
    { events: ["weekend", "peanuts", "beer"], squirrel: true },
    { events: ["work", "touched tree", "pizza", "running", "television"], squirrel: false },
    { events: ["weekend", "cycling", "break", "peanuts", "beer"], squirrel: true },
    { events: ["work", "ice cream", "work", "touched tree", "brushed teeth", "touched tree"], squirrel: false },
    { events: ["work", "pizza", "work", "touched tree", "brushed teeth", "touched tree"], squirrel: false },
    { events: ["work", "ice cream", "cauliflower", "lasagna", "touched tree", "brushed teeth"], squirrel: false },
    { events: ["weekend", "peanuts", "beer"], squirrel: true },
    { events: ["work", "touched tree", "pizza", "running", "television"], squirrel: false },
    { events: ["weekend", "cycling", "break", "peanuts", "beer"], squirrel: true },
    { events: ["work", "pizza", "work", "touched tree", "brushed teeth", "touched tree"], squirrel: false },
    { events: ["work", "ice cream", "cauliflower", "lasagna", "touched tree", "brushed teeth"], squirrel: false },
    { events: ["weekend", "peanuts", "beer"], squirrel: true },
    { events: ["work", "touched tree", "pizza", "running", "television"], squirrel: false },
    { events: ["weekend", "cycling", "break", "peanuts", "beer"], squirrel: true },
    { events: ["work", "pizza", "work", "touched tree", "brushed teeth", "touched tree"], squirrel: false },
    { events: ["work", "ice cream", "cauliflower", "lasagna", "touched tree", "brushed teeth"], squirrel: false },
    { events: ["weekend", "peanuts", "beer"], squirrel: true },
    { events: ["work", "touched tree", "pizza", "running", "television"], squirrel: false },
    { events: ["weekend", "cycling", "break", "peanuts", "beer"], squirrel: true },
    { events: ["work", "pizza", "work", "touched tree", "brushed teeth", "touched tree"], squirrel: false },
    { events: ["work", "ice cream", "cauliflower", "lasagna", "touched tree", "brushed teeth"], squirrel: false },
    { events: ["weekend", "peanuts", "beer"], squirrel: true },
    { events: ["work", "touched tree", "pizza", "running", "television"], squirrel: false },
    { events: ["weekend", "cycling", "break", "peanuts", "beer"], squirrel: true },
    { events: ["work", "pizza", "work", "touched tree", "brushed teeth", "touched tree"], squirrel: false },
    { events: ["work", "ice cream", "cauliflower", "lasagna", "touched tree", "brushed teeth"], squirrel: false },
    { events: ["weekend", "peanuts", "beer"], squirrel: true },
    { events: ["work", "touched tree", "pizza", "running", "television"], squirrel: false },
    { events: ["weekend", "cycling", "break", "peanuts", "beer"], squirrel: true },
    { events: ["work", "pizza", "work", "touched tree", "brushed teeth", "touched tree"], squirrel: false },
    { events: ["work", "ice cream", "cauliflower", "lasagna", "touched tree", "brushed teeth"], squirrel: false }
];

console.log("\n Objects");

console.log(journal)
console.log(journal[0].events)
console.log(journal[0].events.includes("touched tree"))
console.log(journal[0].squirrel)

/**
 * ** Mutability **
 * 
 * Objects and arrays stored in bindings are mutable. When the contents of such a binding are changed, the binding still points to the same object or array. 
 * 
 * The non-primitive data are all immutable. When you need to change them, you must instead create a new object and assign it to the binding. It's impossible to change values of those types.
 * 
 * With objects, there is a difference between having two referneces to the same object and having two different object that contain the same properties
 */

console.log("\n Mutability")

let object1 = { value: 10 };
let object2 = object1;
let object3 = { value: 10 };

console.log(object1 == object2);
console.log(object1 == object3);
object1.value = 15;
console.log(object2.value);
console.log(object3.value);

// The object1 and object2 are the same object, so when we change the value of object1, object2 also changes. But object3 is a different object, so it doesn't change.

let journal2 = [];

function addEntry(events, squirrel) {
    journal2.push({ events, squirrel });
}

/**
 * {events, squirrel} - Is a short hand for events: events, squirrel: squirrel. If a property name in a curly brace notation isn't followed by a value, its value is take from the binding with the same name.
 */

addEntry(["work", "touched tree", "pizza", "running", "television"], false);
console.log(journal2);

addEntry(["work", "ice cream", "cauliflower", "lasagna", "touched tree", "brushed teeth"], false);
console.log(journal2);

addEntry(["weekend", "peanuts", "beer"], true);
console.log(journal2);

/**
 * ** Strings and their Properties
 * 
 * String values are not objects, but JavaScript's `String` type does have a `split` method, as well as several others that can be used to manipulate strings.
 * 
 * We can read properties like length and toUpperCase from string values. But if you try to add a new property, it doesn't stick.
 */

console.log("\n Strings and their Properties")

let kim = "Kim";
kim.age = 88;
console.log(kim.age);

/**
 * Values of type string, number and Boolean are not objects, and though the langauge doesn't complain if you try to set new properties on them, it doesn't stick. It doesn't store those properties.
 */

/**
 * Every String value has a number of methods. Some very useful ones are `slice` and `indexOf`, which resemble the array methods of the same name.
 */

console.log("Coconuts".slice(4, 7), "Slice");
console.log("Coconut".indexOf("u"), "indexOf");

/**
 * 
 * What differentiates a string's `indexOf` can search for a string containing more than one character, whereas the corresponding array method looks only for the single element
 */

console.log("One two three".indexOf("ee"));

/**
 * `trim` removes whitespace (spaces, newlines, tabs, and similar characters) from the start and end of a string.
 */

console.log(" Okay \n ".trim());

/**
 * The `zeroPad` function also exists as a method. It is called `padStart` and takes the desired length and padding character as arguments.
 */

console.log(String(6).padStart(3, "0"));

/**
 * You can split a string on every occurrence of another string with `split`, and join it together again with `join`.
 */

let sentence = "Secretarybirds specialize in stomping";
let words = sentence.split(" ");
console.log(words)
console.log(words.join(". "));

/**
 * A string can be repeated with the `repeat` method, which creates a new string containing muliple copies of the original string, glued together.
 */

let repeatWord = "LA";
console.log(repeatWord.repeat(3));

/**
 * ** Rest Parameters **
 * It can be useful for a function to accept any number of arguments. To write such a function, you put three dots before the function's last parameter, like the below
 */

function max(...numbers) {
    let result = -Infinity;
    for (let number of numbers) {
        if (number > result) result = number;
    }
    return result;
}

console.log(max(4, 1, 9, -2));

/**
 * You can use a similar three-dot notation to call a function with an array of arguments.
 */

let numbers = [5, 1, 7];
console.log(max(...numbers));

/**
 * Sqaure bracket array notation similary allows the triple-dot operator to spread another array into the new array
 */

let arrWords = ["never", "fully"];
console.log(["will", ...words, "understand"]);

/**
 * ** The Math Object **
 * The math object is used as a container to group a bunch of related functionality.
 */

console.log("\n Math Object")

function randomPointOnCircle(radius) {
    let angle = Math.random() * 2 * Math.PI;
    return { x: radius * Math.cos(angle), y: radius * Math.sin(angle) };
}

console.log(randomPointOnCircle(5));
console.log(randomPointOnCircle(2));

/**
 * ** JSON **
 * Objects and arrays are stored in the computer's memory as sequence of bits holding the `addresses` - the place in memeory - of their contents.
 * 
 * JSON, which stands for JavaScript Object Notation, is a text format that is used to store and transport data in a serialization format. It is widely used as a data storage and communication format on the Web, even in languages other than JavaScript.
 * 
 * JSON looks similar to JavaScript's ways of writing arrays and objects, with a few restrictions. All property names have to be surrounded by double quotes, and only simple data expressions are allowed. No function calls, bindings, or anything that involves computation is allowed.
 */

// {
//     "squirrel": false,
//     "events": ["work", "touched tree", "pizza", "running", "television"]
// }

/**
 * JavaScript gives us the function JSON.stringify and JSON.parse to convert data to and from this format. 
 * 
 * JSON.stringify takes a JavaScript value and returns a JSON-encoded string.
 * 
 * JSON.parse takes a JSON-encoded string and converts it to a JavaScript value.
 */

console.log(JSON.stringify({ squirrel: false, events: ["weekend"] }));
console.log(JSON.parse("{\"squirrel\":false,\"events\":[\"weekend\"]}"));


/**
 * ** Exercises
 * 
 * 1. The Sum of a Range
 * This is one of the most important exercises because it ties together loops, arrays, functions and logic building all in one
 */

console.log("\n EXERCISE - Range")

function range(start, end) {
    let result = [];
    for (let i = start; i <= end; i++) {
        result.push(i)
        // console.log(i)
    }
    return result;
}

console.log(range(1, 5));

function sum(numbers) {
    let result = 0;
    for (let number of numbers) {
        result += number;
    }
    return result;
}

console.log(sum([1, 2, 3, 4, 5]));
console.log(sum(range(1, 10)));

function rangeBonus(start, end, step = 1) {
    let result = [];
    if (step > 0) {
        for (let i = start; i <= end; i += step) {
            result.push(i);
            console.log("++", i)
        }
    } else {
        for (let i = start; i >= end; i += step) {
            result.push(i);
            console.log("--", i)
        }
    }
    return result;
}

console.log(rangeBonus(1, 10, 2));
console.log(rangeBonus(5, 2, -1));
console.log(sum(rangeBonus(1, 10)));
console.log(rangeBonus(1, 10, 2)); // → [1,3,5,7,9]
console.log(rangeBonus(5, 2, -1)); // → [5,4,3,2,1]

/**
 * Exercise 2: Reversing an Array
 */
console.log("\n EXERCISE - Reversing an Array")

function reverseArray(array) {
    let reversedArray = [];
    for (let i = array.length - 1; i >= 0; i--) {
        reversedArray.push(array[i]);
    }
    return reversedArray;

}

// Test
console.log(reverseArray(["A", "B", "C"]))

function reverseArrayInPlace(array) {
    for (let i = 0; i < Math.floor(array.length / 2); i++) {
        let old = array[i]; // store the current value temporarily
        array[i] = array[array.length - 1 - i]; // replace with its opposite
        array[array.length - 1 - i] = old; // put the old value in the opposite position
    }
    return array;
}
let arr = [1, 2, 3, 4, 5];
reverseArrayInPlace(arr);
console.log(arr); // → [5, 4, 3, 2, 1]

/**
 * ** Exercise 3 - A List **
 * A list is a linked structure of nested objects, where each object looks like this:
 * {
  value: 1,
  rest: {
    value: 2,
    rest: {
      value: 3,
      rest: null
    }
  }
}

 */

function arrayToList(array) {
    let list = null;

    for (let i = array.length - 1; i >= 0; i--) {
        list = { value: array[i], rest: list };
    }
    return list;
}

console.log(arrayToList([1, 2, 3]));

/**
 * List to Array Conversion
 */

function listToArray(list) {
    let array = [];
    for (let node = list; node; node = node.rest) {
        array.push(node.value);
    }
    return array;
}

console.log(listToArray(arrayToList([1, 2, 3])));

/**
 * The prepend function
 */

function prepend(value, list) {
    return {value, rest: list};
}

console.log(prepend(10, prepend(20, null)));

/**
 * ** Nth Recursive **
 */

function nthRecursive(list, n) {
    if (!list) return undefined;
    if (n === 0) return list.value;
    return nthRecursive(list.rest, n - 1);
}

console.log(nthRecursive(arrayToList([1, 2, 3]), 1));