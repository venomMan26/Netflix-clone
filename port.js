const body = document.body
// body.append('Hello World')
const h1 = document.getElementById('h1')

const indDiv = document.createElement('div');
indDiv.innerHTML = 
            `<h3>Name: John Doe</h3>
            <p>Address: 123 Main Street, Lagos</p>
            <p>Email: johndoe@email.com</p>
            <p>Contact: +234 800 000 0000</p>`
            ;
h1.append(indDiv)


        function showNotify() {
            alert('hello world');
        }

        const h2 = document.getElementById('h2');
            h2.addEventListener('click', function() {
            alert('hello world');
})

const username   = document.getElementById('username');
username.addEventListener('keyup', function() {
    console.log("typing...");
})

const form = document.getElementById('h4');
form.addEventListener('submit', function() {
    alert('Form submitted');
})

let count = 0;
const h5 = document.getElementById('h3');
h5.addEventListener('click', function() {
    count++;
    h5.textContent = `Clicked ${count} times`;
    h5.innerHTML = `Clicked ${count} times`;
})


// high order function
// simple high order function is a function that takes another function as an argument or returns a function as a result.

function greet(name) {
    return "hello " + name
}

function processUser(callback){
    console.log(callback("john"));
}
processUser(greet)


function multiplier(factor) {
    return function(number) {
      return number * factor;
    };  
}

let double = multiplier(2);
console.log(double(10)); 

function calc(a, b, operation  ) {
    return operation(a, b);
}
function add(a,b) {
    return a + b;
}
console.log (calc( 10, 5, add))

function subtract(a,b) {
    return a - b;
}
console.log (calc( 10, 5, subtract))

function multiply(a,b) {
    return a * b;
}
console.log (calc( 10, 5, multiply))

function divide(a,b) {
    return a / b;
}
console.log (calc( 10, 5, divide))


// builtin high order functions
// 1 .forEach() - executes a provided function once for each array element.
// 2. map() - creates a new array with the results of calling a provided function on every element in the calling array.
// 3. filter() - creates a new array with all elements that pass the test implemented by the provided function.
// 4. reduce() - executes a reducer function on each element of the array, resulting in a single output value.
// 5. find() - returns the value of the first element in the array that satisfies the provided testing function. Otherwise undefined is returned.
// 6.some() - tests whether at least one element in the array passes the test implemented by the provided function. It returns a Boolean value.
// 7.every() - tests whether all elements in the array pass the test implemented by the provided function. It returns a Boolean value.
// 8.sort() - sorts the elements of an array in place and returns the sorted array.
// 9.reverse() - reverses an array in place. The first array element becomes the last, and the last array element becomes the first.
// 10.concat() - is used to merge two or more arrays. This method does not change the existing arrays, but instead returns a new array.
// 11. slice() - returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included) where start and end represent the index of items in that array. The original array will not be modified.
// 12. splice() - changes the contents of an array by removing or replacing existing elements and/or adding new elements in place.
// 13. indexOf() - returns the first index at which a given element can be found in the array, or -1 if it is not present.
// 14. lastIndexOf() - returns the last index at which a given element can be found in the array, or -1 if it is not present. The array is searched backwards, starting at fromIndex.
// 15. includes() - determines whether an array includes a certain value among its entries, returning true or false as appropriate.
// 16. join() - creates and returns a new string by concatenating all of the elements in an array (or an array-like object), separated by commas or a specified separator string. If the array has only one item, then that item will be returned without using the separator.
// 17. split() - divides a String into an ordered list of substrings, puts these substrings into an array, and returns the array. The division is done by searching for a pattern; where the pattern is provided as the first parameter in the method's call.
// 18. trim() - removes whitespace from both ends of a string and returns a new string, without modifying the original string.
// 19. toUpperCase() - returns the calling string value converted to uppercase (the value will be converted to a string if it isn't one).
// 20. toLowerCase() - returns the calling string value converted to lowercase (the value will be converted to a string if it isn't one).


// forEach() - executes a provided function once for each array element.
let ages=[10, 20, 30, 40, 50];
ages.forEach(function(age) {
    console.log(age);
})

let names = ['john', 'jane', 'doe' ,'smith', 'tayo'];
names.forEach(function(name) {
    console.log( "hello " + name);
})

let prices = [10, 30, 40, 20,];
prices.forEach(function(price) {
    console.log(price * 2);
})

// map - creates a new array with the results of calling a provided function on every element in the calling array.

let prices2 = [10, 30, 40, 20,];
let doubledPrices = prices2.map(price => price * 2); 
console.log(doubledPrices);

let names2 = ['john', 'jane', 'doe' ,'smith', 'tayo'];
let upperCaseNames = names2.map(name => name.toUpperCase());
console.log(upperCaseNames);

prices2 = [100, 300, 400, 200,];
let withTax = prices2.map(price => price * 1.1);
console.log(withTax);

// filter - creates a new array with all elements that pass the test implemented by the provided function.
let nums =[1, 2, 3, 4, 5, 6, 7, 8 , 9 , 10]
let even = nums.filter(num => num % 2 === 0);
console.log(even);

let odd = nums.filter(num => num % 2 !== 0);
console.log(odd);


let scores = [80, 90, 70, 60, 50 , 85, 95, 75, 65, 55, 82, 92, 72, 62, 52 , 88, 98, 78, 68, 58, 84, 94, 74, 64, 54 , 86, 96, 76, 66, 56 , 89, 99, 79, 69, 59, 83, 93, 73, 63, 53 , 87, 97, 77, 67, 57];
let passed = scores.filter(score => score >= 70);
console.log(passed);

let failed = scores.filter(score => score < 70);
console.log(failed);
