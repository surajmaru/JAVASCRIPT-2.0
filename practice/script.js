 console.log(document.body);
 console.dir(document.body);

 console.dir(document.body.childNodes[3]);



 let header  = document.getElementById("heading");
 console.dir(header);  


 let classes = document.getElementsByClassName("para");
 console.log(classes);
 console.dir(classes);      


 let yo = document.querySelector(".para");
 console.dir(yo);

 
 let yoo = document.querySelectorAll(".para");
 console.dir(yoo);


 
document.querySelector("p").innerHTML = "hola people";

 

console.dir(document.body.firstChild);
console.dir(document.body.lastChild);

let Div = document.querySelector("div");

console.log(Div.innerText);
console.log(Div.innerHTML);
console.log(Div.textContent);


document.querySelector("h1").innerText = "hola";


let h2 = document.querySelector("h2");


h2.innerText += " and suraj too";





let box = document.querySelectorAll(".box");
let idx = 0;
for(let div of box){


    div.innerText = `new statement number ${idx}`;
    idx++;
}


let paragraph = document.querySelector("h2");
console.log(paragraph.getAttribute("class"));
console.log(paragraph.setAttribute("class","newclass"));



 let h3 = document.querySelector("h3");
h3.style.color = "purple";





let neww = document.createElement("button");

neww.innerText = "click";

let div = document.querySelector("div");

div.append(neww);

div.prepend(neww);

let p = document.querySelector("h4")

p.remove();




let newbtn = document.createElement("button");
newbtn.innerText = "on me!";

newbtn.style.backgroundColor = "red";
newbtn.style.color = "white";

document.body.prepend(newbtn);




let h6 = document.querySelector("h6");
h6.classList.add("newclass");