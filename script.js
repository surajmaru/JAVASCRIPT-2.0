   console.log("hello people");
   console.log("myself suraj maru");

   name = "tony stark";
   console.log(name);

   x = null;
   console.log(x);

   y = undefined;
   console.log(undefined);

   isfollow= false; 
   console.log(isfollow);

   isFollow = 'yoyo';
   console.log(isFollow);

   let name1 = 'suraj';
   console.log(name1);


   let a;

   a = 10;
   console.log(a);

   const b = 20;
   console.log(b);

   console.log(typeof b);
   console.log(typeof name1);
   console.log(typeof isfollow);

   let z;
   console.log(z);
   console.log(typeof z);


   let c = BigInt("1234");
   console.log(c);
   console.log(typeof c);


   let d = Symbol("hello");
   console.log(d);
   console.log(typeof d);


   const student = {

   name: "suraj maru",
   rollno: 30,
   age: 20


   };

   student.age = student.age + 1;

   console.log(student);
   console.log(typeof student);

   console.log(student.name);

   console.log(student.age);



   const product = {

   name: "pen",
   rating: 5,
   price: 200

   };

   console.log(product);

   let age = 25;
   let ex = age > 23? "big man":"small man";
   console.log(ex);





   /*let q = prompt("enter a name");


   if(q==="suraj maru"){


   console.log("you can enter");

   }else{

   console.log("you cannot enter");

   }
   */



   /*
   let pro = prompt("Enter student's marks")


   if(pro<=49){
      alert("failed");
   }else if(pro>50&&pro<59){


      alert("Grade D");
   }else if(pro>60&&pro<69){


      alert("Grade C");
   }else if(pro>70&&pro<89){


      alert("Grade B");
   }else if(pro>80&&pro<=100){


      alert("Grade A");
   }else{

      alert("Enter a valid number");
   }
      */




   for(let i=0; i<5; i++/* or i=i+1 */){


      console.log("suraj");
   }
   console.log("loop has ended");


   let sum = 0;
   let sum2 = 5;
   for(i =1; i<=sum2; i++){

      sum += i;


   }
   console.log(sum);

   
   let j = 1;
   do{
   console.log("suraj");
   j++;
   }while(j<=20);



   let str = "suraj";

   for(let i of str){

      console.log("i = ", i );
   }


   const product2 = {

      name: "pen",
      rating: 5,
      price: 200
      
      };
      

      for(let i in product2){
         console.log("keys =",i,"value =", product2[i]);
      }


      /*

      let gameNum = 25;
      let playerNum = prompt("Guess the game number");
      
      while(playerNum != gameNum){

         playerNum = prompt("you entered the wrong number. Guess the game number again");

      }

      alert("yay, you guessed the right number");


      */

      let stri ="suraj maru";

      console.log(stri.length);

      console.log(stri[0]);

      console.log(`hello the sum of 1 + 1 is: ${1+1}`);

      console.log("suraj\nmaru");
      console.log("\tsuraj maru");
      console.log("\tsuraj\n \tmaru");

      let sen= "0123456789";
      
      console.log(sen.slice(1,7));

      let son = "hello";

      console.log(sen.concat(son)); 

      let po= "suraj maru";

      console.log(po.replace("s","m"));


      /*
      let pi = prompt("Enter your full name");

      pii = pi.length*3;

      alert("@"+pi+`${pii}`);

      */





      let strong = ["hello", "hi","hola", "moy bean", "como estas"];



      strong[1] = "no hi";

      console.log(strong);


      console.log(strong.length);

      let k;
      for( k=0; k<strong.length; k++){


         console.log(strong[k]);

      }
      
      /*
      let n = "hey";

      let m = prompt("Personal chatbot");
      if(m===n){


         console.log("how can i help you Suraj?");
      }else{

         console.log("Try another message sir!");

      }
   */
      

      for(let stro of strong){

         console.log(stro);
      }



      let mk = [34,56,34,67,34,87,54];
      let sum5 =0;
      for(let val of mk){

         sum5 += val;

      }


      let avg;

      avg = sum5/mk.length;

      
      console.log(`average marks of the class is ${avg}`);



      let items = [250,645,300,900,50];
      

      let idx = 0;

      for(let val of items){

         let offer = val / 10;
         items[idx] = items[idx] - offer;
         console.log(`items after offer = ${items[idx]}`);
         idx++;
      }

      let arr5 = ["pot","hot","not","slot","travis scott"];
      let pu = arr5.push("michal");
      for (let i = 0; i<arr5.length; i++){


      console.log(arr5[i]);

      }


      arr5.pop(); 
      console.log(arr5);


      console.log(arr5);
      console.log(arr5.toString()); 


      let marvelHeroes = ["ironman","thor","hulk"];

      let dcHeroes = ["superman","batman"];

      let Heroes = marvelHeroes.concat(dcHeroes);

      console.log(Heroes); 


      marvelHeroes.unshift("krish")
      console.log(marvelHeroes);

   let some = marvelHeroes.shift();

   console.log(some);
   console.log(marvelHeroes);

   console.log(marvelHeroes.slice(0,2 ));

   let cc = marvelHeroes.splice(0,2,"chota bheem");
   console.log(marvelHeroes);


   let arr9 = [1,2,3,4,5,6,7,8,9];

   let var9 = arr9.splice(1,4,"chota bheem");
   console.log(arr9);

   arr9.splice(4,1);
   console.log(arr9);


   arr9.splice(2,1,100);
   console.log(arr9);

   let var6 = arr9.splice(3);
   console.log(arr9);
   console.log(var6); 



   function myFunction(msg){
      console.log("hello function");
      console.log(msg);
   }

   myFunction();

   myFunction("hello");

   function yourfunction(x,y){

      console.log(x+y);
   }

   yourfunction(2,9);

   const theirfunction = (a,b)=>{

   console.log(a+b);


   }

   theirfunction(9,5);
   console.log(theirfunction);



   const fun1 = (a,b)=>{
      return a * b ;
   };



   const  countVowels=(str)=> {
   let count=0;
      for(const char of str){
   if(char==="a" || char==="e" || char==="i"|| char==="o"||char==="u"){

      count+=1;

   }
   }
      console.log(count);

   }


   countVowels("welcome");




let arr99 = ["mumbai","delhi","patna","bihar"];

arr99.forEach((val)=>{
   
   console.log(val.toUpperCase());
  
   
});

//arrayu method "forEach"


arr99.forEach((val,idx,arr99)=>{


   console.log(val,idx,arr99);
})


let arr44 = [1,2,3,4,5,6,7,8,9];

arr44.forEach((val)=>{
 
   console.log(val*val); 



})

let arr444 = [1,2,3,4,5,6,7,8,9];

let calc = (val)=>{

   console.log(val*val); 
}

arr444.forEach(calc);

//array method "map"

let newarr = arr444.map((val)=>{


   return val*val;
})

console.log(newarr);

console.log(arr444); 


//array method "filter"
let calcc = (val)=>{

   return val% 2===0;
}


console.log(arr444.filter(calcc));


arr444.filter((val)=>{


   console.log(val%2===0);
})


//array method "reduced"
let arr77 = [1,2,3,4];
let callc = arr77.reduce((prev, next)=>{

   return prev + next;


})

console.log(callc);




let currnn = arr77.reduce((prev, next)=>{

return prev>next ? prev:next;

})

console.log(currnn);


let arr76 = [234,67,45,675,345,54,45,764,456,345,45];

let ca = arr76.filter((val)=>{

   return val>=90;
})
console.log(ca);


/*
let prom = prompt("enter numbers");

let arr554  = [];

for(let i = 1; i<=prom; i++ ){



   arr554[i-1] = i;
}

console.log(arr554);






let calll = arr554.reduce((prev,post)=>{


   return prev+post;
})

console.log(calll);


let callll = arr554.reduce((prev,post)=>{


   return prev*post;
})

console.log(callll);

*/

