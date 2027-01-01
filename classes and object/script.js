// const student={
//     fullName: "Simran kumari",
//     marks: 45,
//     printMarks: function () {
//         console.log("marks=", this.marks);
//     }
// };

// const employee = {
//     calcTax(){
//         console.log("tax rate is 10%");
//     },
// };

// const karanarjun={
//    salary: 50000, 
// };

// karanarjun.__proto__= employee;

class Person {
    constructor(){
        this.species = "homo sapiens";
    }
    eat() {
        console.log("eat");
    }
    work() {
    console.log("do nothing");
    }
}

class engineer extends person{
    constructor(branch){
        super(); //to invoke parents class constructor
        this.branch = this.branch;
    }
    work(){
        console.log("build something new");
    }
}

let engObj = new engineer("computer science");
// simranObj.eat();
// simranObj.work();


