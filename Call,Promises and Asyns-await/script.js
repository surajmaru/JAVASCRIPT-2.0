// this is async programming.

// console.log(1);
// console.log(2);

// setTimeout(()=>{ //setTimeout function.
// console.log(3);
// }, 2000)  //time to execute the program. in miliseconds

// console.log(4);
// console.log(5);


// //callback
// function sum(a,b){

//     console.log(a+b);

// }

// function calculator (a,b,sumCallBack){

// sumCallBack(a,b);

// }

// calculator(1,2, sum); // the "sum" function used as a argument in another function is called as a callback function.


// //callback hell:-
// function  getData(dataId, getNextData){


// setTimeout(()=>{
    
//     console.log("data =",dataId)

//     if(getNextData){

//     getNextData();
// }


// },2000)


// }
// getData(1, ()=>{
//     console.log("getting data2");
//     getData(2, ()=>{
//         console.log("getting data3");
//         getData(3, ()=>{
//             console.log("getting data4");
//             getData(4)})})}) 
// and this is a call back hell.

//promises 
//promises are used to overcome from the callback hell.


//  let promise = new Promise((resolve,reject)=>{

//     console.log("i am a promise");

//     resolve("success")
//     //reject("failure")
//  }); 
//     //console.log(promise);
 
// let promise = new Promise((resolve, reject) => {
//     let success = false;
    
//     if (success) {
//       resolve("The operation was successful!");
//     } else {
//       reject("There was an error.");
//     }
//   });
  
//   promise
//     .then(
//       (result) => { // This function runs if the promise is resolved
//         console.log(result); // Output: "The operation was successful!"
//       },
//       (error) => { // This function runs if the promise is rejected
//         console.log(error); // Output: "There was an error."
//       }
//     );
  

// .then and .catch
// const getPromise = ()=>{

//    return new Promise((resolve,reject)=>{

//         console.log("i am a promise");
//         resolve(123);
//         //reject("error");
//     });

// };

// let promise = getPromise();

// //then
// promise.then((res)=>{
//     console.log("promise fullfilled", res);
// });

//catch
// promise.catch((err)=>{
//     console.log("there was an error", err);
// })


// function asyncfunc(){

//     return new Promise((resolve, reject)=>{

//         setTimeout(()=>{
//             console.log("data 1");
//             resolve("success");
//         }, 1000000);

//     })
// }


// console.log("fetching");
// let p1 = asyncfunc();

// p1.then((res)=>{
//     console.log(res);
// })

//async-await.

// async function hello(){

//     console.log("hello");
// }

// function api(){

//      return new Promise((resolve,reject)=>{
//        setTimeout(()=>{console.log("weather data");
//         resolve(200)},2000 );
//      })
// }
// async function getWeatherData(){
//     await api();
//     await api();
// }

//

function getData(dataId){
    return new Promise((resolve,reject)=>{

        setTimeout(()=>{
            console.log("data", dataId);
            resolve("success");
        },2000);
    });
}

//async-await:-

async function getAllData(){
    await getData(1);
    await getData(2);
    await getData(3);

}

getAllData()

