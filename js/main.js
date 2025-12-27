var imgs =Array.from(document.querySelectorAll(".col-md-4 img"))
var lightContainer=document.querySelector(".lightBoxContainer")
var lightBox =document.querySelector(".lightBox ")
var close =document.querySelector("#close")
var prev = document.querySelector("#prev")
var next = document.querySelector("#next")
var currentIndex;
for(var i=0;i<imgs.length;i++){
    imgs[i].addEventListener("click",function(e){
           lightContainer.classList.remove("d-none")
            lightBox.style.backgroundImage=`url(${e.target.src})`
            currentIndex=imgs.indexOf(e.target)
            console.log(currentIndex);
        }
    )
}
close.addEventListener("click",function(){
     lightContainer.classList.add("d-none")
})
function getImg(){
        var mySrc=imgs[currentIndex].src
     lightBox.style.backgroundImage=`url(${mySrc})`
}
next.addEventListener("click",function(e){
   currentIndex++
   if(currentIndex==imgs.length){
    currentIndex=0
    console.log();
   }

   getImg()
})
prev.addEventListener("click",function(e){
   currentIndex--
 if(currentIndex<0){
currentIndex=imgs.length-1
 }
getImg()
   
})