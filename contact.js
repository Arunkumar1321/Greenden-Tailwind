var slide=document.getElementById("slideNav")
var nav=document.getElementById("nav")
var cancel=document.getElementById("cancel")
nav.addEventListener("click",function(){
    slide.style.right="0"

})
cancel.addEventListener("click",function(){
    slide.style.right="-50%"

})