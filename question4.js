// Question 4: Muraho Kigali

// Loop through numbers from 1 to 15
for (let i = 1; i <= 15; i++) {

    // Check multiples of both 3 and 5 first
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("Muraho Kigali");
    }

    // Check multiples of 3
    else if (i % 3 === 0) {
        console.log("Muraho");
    }

    // Check multiples of 5
    else if (i % 5 === 0) {
        console.log("Kigali");
    }

    // Print the number if no condition matches
    else {
        console.log(i);
    }
}