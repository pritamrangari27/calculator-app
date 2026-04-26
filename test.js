const calc = require('./app');

if (calc.add(2,3) === 5) {
    console.log("Test1 Passed");
} else {
    console.log("Test1 Failed");
}

if (calc.sub(5,3) === 2) {
    console.log("Test2 Passed");
} else {
    console.log("Test2 Failed");
}