// calculator-v1.js
const readline = require('readline');

// --- Operation Functions ---

/**
 * Validates that all arguments are finite numbers.
 * @param {number[]} numbers - An array of numbers.
 * @returns {boolean} - True if valid, false otherwise.
 */
function validateNumbers(numbers) {
    return numbers.every(num => !isNaN(num) && isFinite(num));
}

/**
 * Adds all numbers in the array.
 * @param {number[]} numbers 
 */
function add(numbers) {
    return numbers.reduce((acc, current) => acc + current, 0);
}

/**
 * Subtracts numbers sequentially from the first number.
 * @param {number[]} numbers 
 */
function subtract(numbers) {
    if (numbers.length === 0) return 0;
    return numbers.slice(1).reduce((acc, current) => acc - current, numbers[0]);
}

/**
 * Multiplies all numbers in the array.
 * @param {number[]} numbers 
 */
function multiply(numbers) {
    return numbers.reduce((acc, current) => acc * current, 1);
}

/**
 * Divides the first number by the others sequentially. Includes division by zero handling.
 * @param {number[]} numbers 
 */
function divide(numbers) {
    if (numbers.length < 2) throw new Error("Division requires at least two numbers (numerator and denominator).");
    
    let result = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] === 0) {
            throw new Error("Division by zero is not allowed.");
        }
        result /= numbers[i];
    }
    return result;
}

/**
 * Calculates the average of all numbers.
 * @param {number[]} numbers 
 */
function average(numbers) {
    if (numbers.length === 0) return 0;
    return add(numbers) / numbers.length;
}

// --- Main Application Logic ---

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function displayMenu() {
    console.log("\n--- Calculator Menu ---");
    console.log("1: Add (+) | 2: Subtract (-) | 3: Multiply (*)");
    console.log("4: Divide (/) | 5: Average (Avg) | 6: Exit");
}

function processOperation(operation, numbers) {
    try {
        if (!validateNumbers(numbers)) {
            throw new Error("Invalid input. Please enter valid numerical values.");
        }
        
        let result;
        switch (operation) {
            case '1':
            case '+':
                result = add(numbers);
                break;
            case '2':
            case '-':
                result = subtract(numbers);
                break;
            case '3':
            case '*':
                result = multiply(numbers);
                break;
            case '4':
            case '/':
                result = divide(numbers);
                break;
            case '5':
            case 'avg':
                result = average(numbers);
                break;
            default:
                throw new Error("Invalid operation selected.");
        }

        console.log(\n✅ Result: ${result});

    } catch (error) {
        // Error Handling
        console.error(\n❌ Error: ${error.message});
    }
    
    // Continue the loop
    mainLoop();
}

/**
 * Main application loop to continuously ask for input.
 */
function mainLoop() {
    // Loop control
    displayMenu();
    rl.question('Select an operation (1-6) or type the symbol: ', (operation) => {
        if (operation.toLowerCase() === '6' || operation.toLowerCase() === 'exit') {
            console.log("👋 Calculator closed. Goodbye!");
            rl.close();
            return;
        }

        rl.question('Enter numbers separated by spaces (e.g., 10 5 2): ', (input) => {
            const numbers = input.split(/\s+/).filter(Boolean).map(Number);
            
            // Execute the operation and loop again
            processOperation(operation.toLowerCase(), numbers);
        });
    });
}

// Start the application
console.log("🚀 Console Calculator App - Version 1");
mainLoop();

// Example Usage (Not run here, but what the user would see in the console):
// Select an operation (1-6) or type the symbol: 1
// Enter numbers separated by spaces (e.g., 10 5 2): 10 5
// ✅ Result: 15
Write to Chris Jane Montebon
