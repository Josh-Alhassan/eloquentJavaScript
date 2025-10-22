/**
 * Chapter 5 ** Higher Order Functions **
 * 
 * A large program is a costly one, and not just because of the time it takes to build. Size almost always involves complexity, and complexity confuses programs, in turnm introduce mistakes (bugs) into programs.
 */

/**
 * ** Abstraction **
 * Abstractions hide details and give us the ability to talk about problems at a higher level.
 * 
 * It's a useful skill, in programming, to notice when you are working at too low a level of abstraction.
 */

function repeat(n, action) {
    for (let i = 0; i < n; i++) {
        action(i);
    }
}

repeat(3, console.log);

let labels = [];
repeat(5, i => {
    labels.push(`Unit ${i + 1}`)
});

console.log(labels)

/**
 * Functions that operate on other functions, either by taking them as arguments or by returning them, are called `higher order functions`
 * 
 * Higher order functions allow us to abstract over actions, not just values.
 * 
 * For example, you can have functions that create new functions.
 */

function greaterThan(n) {
    return function (m) {
        return m > n;
    }
}

let greaterThan10 = greaterThan(10);
console.log(greaterThan10(11));

/**
 * You can write functions that provide new types of control flow.
 */

function unless(test, then) {
    if (!test) then()
}

repeat(3, n => {
    unless(n % 2 == 1, () => {
        console.log(n, "Is even")
    })
})

/**
 * Built-in array method that provides something like a for/of loop as a higher order function - forEach()
 */

let nums = [1, 2, 3, 4]

nums.forEach(n => {
    console.log(n)
})

/**
 * ** Filtering Array
 * 
 * The following function filters out the elements in the array that don't pass a test:
 */

function filter(array, test) {
    let passed = [];
    for (let element of array) {
        if (test(element)) {
            passed.push(element);
        }
    }

    return passed;
}
