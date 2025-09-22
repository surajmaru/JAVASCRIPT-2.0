// api's

//application programming interface.



const URL = "https://api.thecatapi.com/v1/images/0XYvRd7oD";

let url = document.querySelector(".p");
let get = document.querySelector("#get");

//by async await
let getFacts = async()=>{
console.log("getting data..")
let response =  await fetch(URL);
console.log(response); // the response is in the JSON formnat.
let data = await response.json(); // this line will the above response usable and readable fror us..
console.log(data);
console.log(data.id);
url.innerHTML = data.breeds[0].description;
}


// by promise-chaining.
// function getFacts() {

//     fetch(URL).then((response)=>{

//        return response.json();

//     }).then((data)=>{
//         console.log(data)    
//         url.innerHTML = data.breeds[0].description;

//     });

// }

get.addEventListener("click", getFacts )

