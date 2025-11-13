let increase=document.getElementById("increase")
let decrease=document.getElementById("decrease")
let reset=document.getElementById("reset")
let counter=document.getElementById("counter")

increase.addEventListener("click",()=>{
    counter.innerText=Number(counter.innerText)+1
})

decrease.addEventListener("click",()=>{
    counter.innerText=Number(counter.innerText)-1
})

reset.addEventListener("click",()=>{
    counter.innerText=0
})


//thanks for watching
//have any questions??
//leave it in comments or contact with me personally on instagram or linkedin
