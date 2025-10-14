// Chapter 2 - Functions
/**
 * Functions helps stuctire large programs, reduce repetition and help isolate sub programs.
 * 
 * - Defining Functions
 * A function definition is a regular binding where the value of the binding is a function.
 */

const square = function(x) {
    return x * x;
}

console.log(square(12))

/**
 * Functions have set of paramenters and a body which contains the statements that are to be executed when the function is called.
 * 
 * A function can have multiple parameters or no parameters at all.
 */

const makeNoise = function() {
    console.log("Pling!");
}

makeNoise()

const power = function(base, exponent) {
    let result = 1;
    for (let count = 0; count < exponent; count++) {
        result *= base;
        console.log(result);
    }
    return result
}

console.log(power(2, 10))

/**
 * A return keyword without an expression after it will cause the function to return undefined.
 * 
 * Parameters to a funciton behave like regular bidings, but their initial values are given by the caller of the function, not the code in the function itself.
 */

/**
 * ** Bindings and Scopes **
 * scope - the part of the program in which the binding are visible.
 * 
 * Bindings defined outside of any function or block, the scope is the whole ptogram, you can refer to such bindings wherever you want. These are called `global`.
 * 
 * Bindings created for function parameters or declared inside a funciton can only be referenced in that function, so they are known as `local` bindings.
 * 
 * Everytime a function is called, new instances of bindings ae created.
 * 
 * Each function call acts in its local environment.
 */

let x = 10;
if (true) {
    let y = 20;
    var z = 30;
    console.log(x + y + z)
}

console.log(x + z)
/**
 * Each scope can look out into the scope around it. The exception is when multiple bindings have the same name, code can only see the innermost one.
 */

console.log("\n Scope and Bindings")
const halve = function(n) {
    return n / 2;
}

let n = 10;
console.log(halve(100))
console.log(n);

/**
 * ** Nested Scope **
 * Blocks and funcitons can be created inside other blocks and functions, producing multiple degrees of locality.
 */
console.log("\n Nested Scope");

const hummus = function(factor) {
    const ingredient = function(amount, unit, name) {
        let ingredientAmount = amount * factor;
        if (ingredientAmount > 1) {
            unit += "s";
            console.log(unit);
        }
        console.log(`${ingredientAmount} ${unit} ${name}`);
    };
    ingredient(1, "Can", "Chickpeas");
    ingredient(0.25, "cup", "tahini");
    ingredient(0.25, "cup", "lemon juice");
    ingredient(1, "Clove", "garlic");
    ingredient(2, "tablespoon", "Olive oil");
    ingredient(0.5, "teaspoon", "cumin");
}

hummus(1)

/**
 * Each local scope can see all the local scopes that contain it, and all scopes can see the global scope - This approach ot binding visibility is called `lexical scoping`
 */

/**
 * ** Functions as Values **`
 * 
 * A funciton value cand do all the things that values can do. You can use it in arbitrary expressions, not just call it. It is possible to store a function value in a new binding, pass it as an argument to a new function and so on.
 * 
 * A binding that holds a function is still just a regular binding and can, if not constant, be assigned a new value.
 */

const safeMode = true;

let launchMissles = function() {
    missleSystem.launch("now");
};
if (safeMode) {
    launchMissles = function() {
        console.log("Do nothing")
    }
}

console.log("\n Functions as Values")
console.log(launchMissles())

/**
 * ** Declaration Notation **
 * When the `function` keyword is used at the start of a statement, it works differently.
 * 
 * function square(x) {
 *   return x * x;
 * }
 * 
 * the function above is a `function declaration`. It defines the binding `square` and points it at a given function.
 * 
 * There's one subtlety with this form of function definition.
 */

console.log("\n Declaration Notation");
console.log("The future says:", future());

function future() {
    return "You'll have flying cars"
}

/**
 * Function declarations are not part of the regular top-to-bottom flow of control. They are conceptually moved to the top of their scope and can be used by all the code in that scope.
 */

/**
 * ** Arrow Functions **
 * This is the third notation for functions. Instead of the `function` keyword, it uses an arrow (=>) made up of equals and greater-than characters
 */

const powerArrFunc = (base, exponent) => {
    let result = 1;
    for (let count = 0; count < exponent; count++) {
        result *= base;
    }
    return result;
}

/**
 * When there's only one parameter name, you can omit the parentheses around the parameter list.
 */
const square1 = (x) => {return x * x};
const square2 = x => x * x;

/**
 * When an arrow function has no parameter at all, it's parameter list is just an empty set of parantheses
 */

const horn = () => {
    console.log("Toot");
};

/**
 * Arrow functions were introduced in ES 2015 mostly to make it possible to write small function expressions in a less verbose way.
 */

/**
 * ** The Call Stack **
 * Everytime a function is called, the current context is sotred on top of a stack. When a function returns, it removes the top context from the stack and uses that context to continue execution.
 * 
 * The callstack is what javaScript uses to keep track of functions that are currently being executed.
 * 
 * Storing stack requires space in the computer's memeory. When the stack grows too big, the computer will fail with a message like "Out of stack space" or "too much recursion".
 */
console.log("\n Call Stack")
function chicken() {
    return egg();
}

function egg() {
    return chicken();
}

// console.log(chicken() + "Came first.")

/**
 * ** Optional Arguments **
 * JavaScript is extremely broad-minded about the number of arguments you can pass to a function. If you pass too many, the extra ones are ignored. I fyou pass too few, the missing parameters get assigned the value "undefined."
 */
console.log("\n Optional Argument")
function minus (a, b) {
    if (b === undefined) return -a;
    else return a - b;
}

console.log(minus(10));
console.log(minus(10, 5))

/**
 * If you write an = operator after a parameter, followed by an expression, the value of that expression will replace the arguement when it is not given.
 */

function powerOpAug(base, exponent = 2) {
    let result = 1;
    for (let count = 0; count < exponent; count++) {
        result *= base;
    }
    return result;
}

console.log(powerOpAug(4))
console.log(powerOpAug(2, 6));

/**
 * ** Closure **
 * Local bindings are created a new for every function call.
 * 
 * A function that references bindings from local scopes around it is called `closure`.
 * 
 * In simple term, a closure is form when a function "remembers" and accesses variables form its outer (parent) scope, even after that outer function has finished executing.
 */

function multiplier(factor) {
    return number => number * factor;
}

let twice = multiplier(2);
console.log("\n Closure")
console.log(twice(5))

/**
 * ** Recursion **
 * It is perfectly ok for a function to clal itself as long as it doesn't do it so often that it overflows the stack.
 * 
 * A function that calls itself is called recursive
 */

function recursivePower(base, exponent) {
    if (exponent === 0) {
        return 1;
    } else {
        return base * recursivePower(base, exponent - 1)
    }
}

console.log("\n Recursion")
console.log(recursivePower(2, 3))
/**
 * Recursion in JavaScript is about 3 times slower than looping version. Running through a simple loop is generally cheaper than calling a functoin multiple times.
 */

// Exercise
function findSolution(target) {
    function find(current, history) {
        if (current == target) {
            return history;
        } else if (current > target) {
            return null;
        } else {
            return find(current + 5, `(${history} + 5)`) || find(current * 3, `(${history} * 3)`);
        }
    }
    return find(1, "1");
}

console.log(findSolution(52));

/**
 * ** Growing functions **
 * 
 * Hints: How difficult it is to find a good name for a function is a good indeication of how clear a concept it is that you are trying to wrap.
 */

function printFarmInventory(cows, chickens) {
    let cowString = String(cows);
    while (cowString.length < 3) {
        cowString = "0" + cowString;
    }
    console.log(`${cowString} Cows`);

    let chickenString = String(chickens);
    while (chickenString.length < 3) {
        chickenString = "0" + chickenString;
    }

    console.log(`${chickenString} Chickens`)
}
console.log("\n Growing Function")
printFarmInventory(7, 11)

// Better way to rewrite the code above
function zeroPad(number, width) {
    let string = String(number);
    while (string.length < width) {
        string = "0" + string;
    }
    return string;
}

function newPrintFarmInventory(cows, chickens, pigs) {
    console.log(`${zeroPad(cows, 3)} Cows`);
    console.log(`${zeroPad(chickens, 3)} Chickens`);
    console.log(`${zeroPad(pigs, 3)} Pigs`)
}

newPrintFarmInventory(7, 16, 3);

/**
 * ** Functions with Side Effects **
 * Functions can be roughly divided into those that are called for thier side effects and those that are called for their return value.
 * 
 * Functions that create values are easier to combine in new ways than functions that directly perform side effects.
 * 
 * A pure function is a specific kind of value-production function that not only has no side effects but also doesn't rely on side effects from other code.
 * 
 * Side effect - Happens when a function *changes something outside of its own scope*. that is, something other than returning a value.
 * 
 * Examples of Side Effects functions
 * - The function modifies a variable outside its local scope (e.g global Variable)
 * 
 * - Modifying an object or array passed as an argument
 * 
 * - Logging to the console (interacting with the outside environment)
 * 
 * - Writing to LocalStorage or a database (Changes external data)
 * 
 * - Making an HTTP request (communicates with an external system)
 * 
 * - Manipulating the DOM
 */

// Impure function
let counter = 0;

function increaseCounter() {
    counter++; // modifies ecternal variable
    console.log("Counter:", counter) // Also a side effect
}

increaseCounter()
increaseCounter()

// Pure function
function add(a, b) {
    return a + b;
}

console.log(add(2, 3)); //5


/**
 * *** EXERCISE ***
 * 
 * 1. Recursion Exercise
 * 
 * Recursive isEven with negative-number handling
 */

console.log("\n Exercise Section - Recursion")

function isEven(n) {
    // fix for negative numbers
    if (n < 0) n = Math.abs(n);

    // base cases
    if (n === 0) return true;
    if (n === 1) return false;

    // recursive step
    return isEven(n - 2);
}

// Tests and expexted outputs
console.log(isEven(50))
console.log(isEven(75))
console.log(isEven(-1))

/**
 * Exercise 2: BEAN COUNTING
 * 
 * countChar: counts how many times 'ch' appears in 'str'
 */

console.log("\n Exercise 2 - Bean Counting")
function countChar(str, ch) {
    // defensive: ensure str is a string and ch is a single character
    if (typeof str !== "string") str = String(str);
    if (typeof ch !== "string" || ch.length === 0) {
        throw new Error("Countchar expects a non-empty string for the character to count.")
    }

    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (str[i] === ch) {
            count++;
        }
    }
    return count
}

// countBs: counts uppercase "B" by reusing countChar
function countBs(str) {
    return countChar(str, "B")
}

console.log(countBs("BBC"));            // 2
console.log(countBs("BaBy BubbB"));     // 4 (counts only uppercase B)
console.log(countChar("kakkerlak", "k"));// 4
console.log(countChar("hello", "l"));    // 2
console.log(countChar("", "a"));         // 0


console.log("\n Minimum Value")
function minimumValue(a, b) {
    if (a < b) return a
    if (b < a) return b;
}

console.log(minimumValue(12, 7))
console.log(minimumValue(3, 23))