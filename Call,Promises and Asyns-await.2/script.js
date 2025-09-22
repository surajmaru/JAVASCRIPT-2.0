//this is a synchronous code.

// console.log("1");
// console.log("2");
// setTimeout(()=>{console.log("hello");},2000)
// console.log("3");
// console.log("4");


// function sum (a,b){
//     console.log(a+b);
// }

// function calc(a,b,summ){
// summ(a,b);
// }

// calc(1,2,sum) // calling a function as parameter into a other function is called as callback.


// callback hell

// function getData(id,getnext){

//    setTimeout(()=>{

//     console.log("data",id);
//     if(getnext){
//             getnext();

//     }
//    },2000) 
// }


// // this all lines is callback hell
// getData(1, ()=>{
//     getData(2,()=>{
//         getData(3,()=>{  
//             getData(4)
//         })
//     })
// }); 


// promises.

// let promise = new Promise ((resolve,reject)=>{.....})


// let fun = ()=>{

//     return new Promise((resolve,reject)=>{

//         console.log("promise")
//        resolve("1234")
//         //reject("error")
//     })
    

// }

//then catch

// let promise = fun();
// // if the promise have been resolved then it will return to this .then method.
// promise.then((res)=>{
//     console.log("success",res)
// })

// // or if the promise have been rejected then it will return to this .catch method.
// promise.catch((err)=>{
//     console.log("there was an error",err)
// })


//by promise chaining

// function getData(id){

//     return new Promise((resolve,reject)=>{

//         setTimeout(()=>{

//             console.log("data",id);
//             resolve("success")
//             //reject("error")
           
//            },2000) 
        

//     })
//  }


// getData(1).then((res)=>{
// console.log(res);

//     getData(2).then((res)=>{
//         console.log(res);

//         getData(3).then((res)=>{
//             console.log(res);
//     })
// })
// })

//or
// getData(1).then((res)=>{
//     return getData(2);
    
//     }).then((res)=>{
//         return getData(3)
//     }).then((res)=>{
//         console.log(res);
//     })
    


 
 //promise chaining.

//  function somefun (){

//     return new Promise((resolve,reject)=>{

//         setTimeout(()=>{

//             console.log("data1");
//             resolve("success")


//         },2000)
//     })
//  }



//  function somefun2 (){

//     return new Promise((resolve,reject)=>{

//         setTimeout(()=>{

//             console.log("data2");
//             resolve("success")


//         },2000)
//     })
//  }

// console.log("fetching data 1")
//  somefun().then((res)=>{

//     console.log(res);
//     console.log("fetching data 2")

//     somefun2().then((res)=>{
//     console.log(res);
//     })


// })

//async await..

// async means it has to return a promise compoulsorily

// async function hello (){

//     console.log("hello");
// }


// function api (){
//     return new Promise((resolve,reject)=>{
//        setTimeout(()=>{
//         console.log("weather data")
//         resolve(200);
//        },2000) 
//     })
// }



// async function getWeather (){
//     await api();
//     await api();
// }


function getData(id){

    return new Promise((resolve,reject)=>{

        setTimeout(()=>{

            console.log("data",id);
            resolve("success")
            //reject("error")
           
           },2000) 
        

    })
 }


 async function getall (){

    await getData(1);
    await getData(2);
    await getData(3);
    await getData(4);


}

getall();