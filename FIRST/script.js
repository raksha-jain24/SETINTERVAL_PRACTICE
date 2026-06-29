let btn = document.querySelector(".btn");
let notifications = document.querySelectorAll(".show");

let open = false;

btn.addEventListener("click", ()=>{

    if(!open){

        notifications.forEach((item,index)=>{

            setTimeout(()=>{

                item.style.opacity="1";
                item.style.transform="translateY(0)";
                item.style.transition="0.5s ease";

            },index*300);

        });

        open=true;
    }
    

});