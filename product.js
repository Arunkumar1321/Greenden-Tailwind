var slide=document.getElementById("slideNav")
var nav=document.getElementById("nav")
var cancel=document.getElementById("cancel")
nav.addEventListener("click",function(){
    slide.style.right="0"

})
cancel.addEventListener("click",function(){
    slide.style.right="-50%"

})
var search=document.getElementById("search")
search.addEventListener("keyup",function(event){
    var pcon=document.getElementById("product__container")
    var plist=document.querySelectorAll(".plist")
   
    var enteredvalue=event.target.value.toUpperCase();
    for( var i=0;i<plist.length;i=i+1)
    {
         var pname=plist[i].querySelectorAll("h1")[0];
        if(pname.textContent.toUpperCase().indexOf(enteredvalue)>-1){
            plist[i].style.display="block"
        }else{
            plist[i].style.display="none"
        }
    }
})