let cross=document.querySelector(".cross");
let popup=document.querySelector(".popup");
let counter=document.querySelector(".counter");
let count=0;

setTimeout(()=>{
    popup.style.visibility="visible";

 
stop = setInterval(()=>{
    count++;
    counter.textContent = count;
    console.log(count);

    if(count == 6){
        clearInterval(stop);
        popup.style.display="none";
    }
},1000)
},5000)

cross.addEventListener("click",()=>{
    popup.style.display="none";
},1000)
