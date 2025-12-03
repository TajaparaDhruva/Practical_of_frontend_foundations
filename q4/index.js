let image=document.querySelector(".image");
let button = document.querySelector(".button");

function hideShow(){
    sessionStorage.setItem("image","show");
}

button.addEventListener('click',hideShow());