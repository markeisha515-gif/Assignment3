
// Step 1: For loop to check odd/even
for (let i = 0; i <= 10; i++) {
if (i % 2 === 0) {
document.write(`Count ${i} is even<br>`);
} else {
document.write(`Count ${i} is odd<br>`);
}
}

// Step 2: Prompt user and do-while loop
let myNum;
do {
myNum = parseInt(prompt("Enter a number between 5 and 20:"), 10);
} while (isNaN(myNum) || myNum < 5 || myNum > 20);

let counter = 1;
do {
document.write(`Counter: ${counter}<br>`);
counter++;
} while (counter <= myNum);

// Step 3: Subjects array and forEach display
const subjects = ["Accounting", "Algebra", "Programming", "Art", "Data Analytics"];
subjects.forEach(function(subject) {
document.write(`${subject}<br>`);
});

// Step 4: Display array values separated by commas
document.write(subjects.join(', '));

