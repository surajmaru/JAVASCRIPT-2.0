
import { countryList } from "./codes.js";


let BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies"


const dropdown = document.querySelectorAll(".dropdown select");
const fromcurr = document.querySelector(".from select")
const tocurr = document.querySelector(".to select")



let i=0;


for(let select of dropdown){

for (let code in countryList) {

    let newOption = document.createElement("option")
    newOption.innerHTML = code;
    newOption.value = code;
    if(select.name === "from" && code === "USD"){
        newOption.selected = "selected"
    }
    if(select.name === "to" && code === "INR"){
        newOption.selected = "selected"
    }
    select.append(newOption);


}

select.addEventListener("change", (evt)=>{

    updateFlag(evt.target);
} )

}

const updateFlag = (element)=>{

let  code = element.value;

let countryCode = countryList[code];
let newSrc = `https://flagsapi.com/${countryCode}/shiny/64.png`
let img = element.parentElement.querySelector("img");
img.src = newSrc; 

}

const btn = document.querySelector("form button");

btn.addEventListener("click", async (e)=>{
    e.preventDefault();
    let amt = document.querySelector(".amount input")
    let amtVal = amt.value;
    console.log(amtVal)
    if(amtVal ==="" || amtVal<1 ){
        amtVal = 1;
        amt.value = "1";
        
    }

    const URL = `${BASE_URL}/${fromcurr.value.toLowerCase()}.json`;
    console.log(URL)
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data[tocurr.value.toLowerCase()]
    console.log(rate)

})
