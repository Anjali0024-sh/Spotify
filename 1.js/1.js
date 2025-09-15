// const readline = require('readline');

// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// });

// function askQuarter() {
//     rl.question('Enter quarter number (1-4): ', (quarterInput) => {
//         let quarter = parseInt(quarterInput);

//         switch (quarter) {
//             case 1:
//                 console.log('January, February, March');
//                 break;
//             case 2:
//                 console.log('April, May, June');
//                 break;
//             case 3:
//                 console.log('July, August, September');
//                 break;
//             case 4:
//                 console.log('October, November, December');
//                 break;
//             default:
//                 console.log('Invalid quarter number.');
//         }

//         askString();
//     });
// }

// function askString() {
//     rl.question('Enter a string: ', (str) => {
//         if ((str.startsWith('A') || str.startsWith('a')) && str.length > 5) {
//             console.log('The string is golden.');
//         } else {
//             console.log('The string is not golden.');
//         }

//         askThreeNumbers();
//     });
// }

// function askThreeNumbers() {
//     rl.question('Enter first number: ', (num1) => {
//         rl.question('Enter second number: ', (num2) => {
//             rl.question('Enter third number: ', (num3) => {
//                 let largest = Math.max(parseFloat(num1), parseFloat(num2), parseFloat(num3));
//                 console.log(`The largest number is ${largest}`);

//                 askLastDigit();
//             });
//         });
//     });
// }

// function askLastDigit() {
//     rl.question('Enter first number to compare last digit: ', (n1) => {
//         rl.question('Enter second number to compare last digit: ', (n2) => {
//             if (n1.slice(-1) === n2.slice(-1)) {
//                 console.log('Both numbers have the same last digit.');
//             } else {
//                 console.log('The numbers have different last digits.');
//             }

//             rl.close();
//         });
//     });
// }

// // Start the process
// askQuarter();


let todo = [];
let req = prompt("please enter your req");
while(true){
    if(req === "quit"){
        console.log("quitting app");
        break;
    }
    if(req== "list"){
        console.log("-------");
        for(let i = 0; i<todo.length; i++){
           console.log(i,todo[i])
        }
        console.log("------");
    }else if(req == "add"){
        let task = prompt("please enter the task you want to add");
        todo.push(task);
        console.log("task added")
    }else if(req === "delete"){
        let idx = prompt("please enter the task index");
        todo.splice(idx,1);
        console.log("task deleted");
    }else{
        console.log("wrong request")
    }
    req = prompt("please enter your req")
}