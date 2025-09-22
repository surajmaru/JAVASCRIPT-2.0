const student = {

name: "raju",
mks : 98,
printmks: function(){

   console.log("marks =", this.mks ); //this.mks is equal to student.mks
}


//other examples

};
 
let obj1 = {

    tax(){
        console.log("tax is 10%");
    }
}

let obj2 = {


    salary:5000,
    tax(){

        console.log("tax is 20%");
        // in here when we print the result we get the property of our own object function rather than goint to prototyle and to the other object.


    }};

obj2.__proto__ = obj1; //we can use properties of obj1 in obj2.
// obj2.__proto__ = obj1; and vise versa.


// classes

class Toyotacar {


    constructor(brand, mileage){

        console.log("creating new costructor");
        this.brand = brand;  //this.brand means its of the object
                                // and the = brand is the parameter of the setBrand.
                                
        this.mileage = mileage;                        
    }

    start(){

        console.log("start");
    }

    
    stop(){

        console.log("stop");
    }


    // setBrand(brand){
    //     this.brand = brand; //this.brand means its of the object
    //                         // and the = brand is the parameter of   the setBrand 
    // }
}

let myObj = new Toyotacar("fortuner", 10);
//myObj.setBrand("fortuner");
console.log(myObj)

let myObj2 = new Toyotacar("lexus", 20);

console.log(myObj2)
//to create/convert a object from a class.
//myObj is now a object and the Toyotacar class is converted into a object. and we can use it as a object.

// ex:- myObj.start() 
// op = start.
 

  
class parent{

    hello(){

        console.log("hello");
    }
}


class child extends parent{


}

let obj3 = new child();
// in console:- obj3.hello() op:- hello.
// and when obj3.hi() op:- error.

// this is because we have inherited the properties of parent class to the child class. 

class person {

    constructor(name){
        console.log("parent constructor");
        this.species = "homo sapiens";
        this.name = name;
    }


    eat(){
        console.log("eat");
    }

    sleep(){

        console.log("sleep");
    }

    work(){
        console.log("chill out");
    }

}

class engineer extends person {

    constructor(name /* branch*/){

        console.log("child constructor");
        super(name)// to invoke parent class constructor.
        //this.branch = branch;
        // we cannot use a  diffrent constructor in a derived class and if we want to use a constructor in the child class we have  to use a super keyword in the derived class as shown above.
        console.log("exit child constructor");
    }


    work(){
        super.eat();
        console.log("build something");

        // console.log:- suraj.work() op:- eat and build something
    }

    //here, when the child class and the parent class has the same function, in the output we get it from "the child class".
    //its called as "method overriding"
}

let suraj = new engineer("suraj" /*"branch" */);

// here, in console:- suraj op:- engineer class as object.
// console:-  suraj.work() op:- build something.

// now, as we did "class engineer extends person" we can use the function and properties of the "person" class in the engineer(child class) class.

// now, console:- suraj.eat() op:- eat

// we have to use the "super" keyword for accessing the properties of the parent class into the child class.


//example:-

//qts:- You are creating a website for your college. Create a class User with 2 properties, name & email. It also has a method called viewData() that allows user to view website data.

let DATA = "secret info";

class user {

    constructor(name, email){

        this.name = name;
        this.email = email;

    }

    //method/function
    viewData(){
        console.log("data =", DATA);
    }
}

let student1 = new user("suraj", "xyz@gmail.com");
let student2 = new user("aman", "abc@gmail.com");

let teacher = new user("anand", "qwe@gmai.com");

//example2:-

//Qs2:- Create a new class called Admin which inherits from User. Add a new method called editData to Admin that allows it to edit website data.

class admin extends user {

editData(){

    DATA = "no secret info";
    console.log("data =",DATA);
}

}

let stu1 = new admin("some student", "some email");



//error handling:-
//try-catch

let a =5;
let b = 10;
console.log("a = ",a);
console.log("b = ",b);
console.log(a+b);
console.log(a+b);

try{//we put our hoped error line in the "try".
    console.log(a+c);//error line 

}catch(err){// and get whats the error in the "catch".
    console.log(err);
}

    console.log(a+b);
    console.log(a+b);
// and it continues printing the rest of the code.