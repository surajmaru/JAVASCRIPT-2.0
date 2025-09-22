let btn1 = document.querySelector("#btn1");

btn1.onclick = ()=>{console.log("halo")}



let btn3 = document.querySelector("#btn3");


btn3.addEventListener("click", (event)=>{console.log("hello")
    console.log(event)
console.log(event.target)
console.log(event.type);
} )



let handler1 = ()=>{console.log("handler 1")
} 




btn3.addEventListener("click", handler1)


btn3.addEventListener("click", ()=>{console.log("handler 2")})


btn3.removeEventListener("click", handler1)


//toggle button

let btn5 = document.querySelector("#btn5");

let currMode = "light";
let fun = ()=>{    
    
 if(currMode === "light"){

 currMode = "dark";

 document.querySelector("body").classList.add("dark");
 document.querySelector("body").classList.remove("light");

} else{
    
    currMode="light"
    let some = document.querySelector("body");

    some.classList.add("light")
    some.classList.remove("dark")

} 

console.log(currMode)}

btn5.addEventListener("click", fun)