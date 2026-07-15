// Task 1
function task1() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Task 1: User Login Successful");
            resolve("User Logged In");
        }, 1000);
    });
}

// Task 2 (depends on Task 1)
function task2(message) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Task 2: Fetch User Profile");
            resolve(message + " -> Profile Loaded");
        }, 1000);
    });
}

// Task 3 (depends on Task 2)
function task3(message) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Task 3: Display Dashboard");
            resolve(message + " -> Dashboard Displayed");
        }, 1000);
    });
}

// Chained Promises
task1()
    .then(task2)
    .then(task3)
    .then((result) => {
        console.log("\nFinal Result:");
        console.log(result);
    })
    .catch((err) => {
        console.log("Error:", err);
    });