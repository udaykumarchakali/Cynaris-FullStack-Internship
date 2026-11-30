
// ==========================================
// WEEK 2 - DAY 3: JAVASCRIPT FUNDAMENTALS
// ==========================================


// 1. Arrow Function
const greet = (name) => {
    return `Hello, ${name}!`;
};

console.log("1. Greeting:", greet("Uday"));


// 2. Function with Default Parameter
const add = (a, b = 0) => {
    return a + b;
};

console.log("2. Addition:", add(10));


// 3. Arrow Function with Multiple Parameters
const multiply = (a, b) => a * b;

console.log("3. Multiplication:", multiply(5, 4));


// 4. Check Even or Odd
const checkEven = (number) => {
    return number % 2 === 0 ? "Even" : "Odd";
};

console.log("4. Number:", checkEven(10));


// 5. Function with Object Parameter
const getUserDetails = (user) => {
    return `${user.name} is ${user.age} years old`;
};

const user = {
    name: "Uday",
    age: 22
};

console.log("5. User:", getUserDetails(user));


// 6. Rest Operator
const calculateTotal = (...numbers) => {
    return numbers.reduce((total, number) => total + number, 0);
};

console.log("6. Total:", calculateTotal(10, 20, 30, 40));


// 7. Spread Operator
const firstNumbers = [10, 20, 30];
const secondNumbers = [...firstNumbers, 40, 50];

console.log("7. Spread Array:", secondNumbers);


// 8. Find Maximum Number using Rest Operator
const findMaximum = (...numbers) => {
    return Math.max(...numbers);
};

console.log("8. Maximum:", findMaximum(10, 50, 30, 90, 20));


// 9. Array Function using map()
const doubleNumbers = (numbers) => {
    return numbers.map(number => number * 2);
};

console.log("9. Doubled Numbers:", doubleNumbers([1, 2, 3, 4]));


// 10. Function with Default Parameter
const createMessage = (name = "Guest") => {
    return `Welcome, ${name}!`;
};

console.log("10. Message:", createMessage());


// ==========================================
// PROMISE USING .then() AND .catch()
// ==========================================

console.log("\n--- Promise Example ---");

const getData = () => {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            const success = true;

            if (success) {
                resolve("Data received successfully!");
            } else {
                reject("Failed to receive data.");
            }

        }, 2000);
    });
};

getData()
    .then(response => {
        console.log("Promise Success:", response);
    })
    .catch(error => {
        console.log("Promise Error:", error);
    });


// ==========================================
// ASYNC / AWAIT WITH FETCH API
// ==========================================

console.log("\n--- Fetch API Example ---");

const fetchPost = async () => {

    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts/1"
        );

        // Check whether the API request was successful
        if (!response.ok) {
            throw new Error("API request failed");
        }

        // Convert response into JSON
        const data = await response.json();

        console.log("API Data:");
        console.log("Post ID:", data.id);
        console.log("Title:", data.title);
        console.log("Body:", data.body);

    } catch (error) {
        console.log("Error:", error.message);
    }
};

// Call the async function
fetchPost();
