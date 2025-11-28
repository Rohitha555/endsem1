import React 
function greet(name, callback) {
    console.log(`Hello, ${name}!`);
    callback();
}

// Example usage:
greet("Alice", () => {
    console.log("Greeting complete!");
});
