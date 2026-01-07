const generate_btn=document.getElementById("generate-btn")

let randomColor=function(){
    let hex="0123456789ABCDEF"
    let color="#"

    for(let i=0;i<6;i++){
        color+=hex[Math.floor(Math.random()*16)]
    }
    return color
}
generatePallete()
generate_btn.addEventListener("click",generatePallete)

function generatePallete(){
    const color=document.querySelectorAll(".color")
    const hex=document.querySelectorAll(".hex-code")

    color.forEach((box,index)=>{
        let color=randomColor();
       box.style.backgroundColor=color
       hex[index].textContent=color
    })
}


