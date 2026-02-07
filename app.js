let  boxes 
= document.querySelectorAll(".sanu");

let resetbtn = document.querySelector("#reset");

let messgebox=document.querySelector(".messege");
let newgamebtn =document.querySelector("#newgame");



let turn= true;

const winner =[
    [0,1,2],
    [
    0,3,6
  ]

,[0,4,8],
[1,4,7 ],[2,5,8],
[2,4,6],[3,4,5],[6,7,8]
];
 boxes.forEach(sanu => {
  sanu.addEventListener("click",()=>{
    console.log("box was clicked"); 
      
    
   if(turn )
{
  sanu.innerText="o";
   
  turn=false;
}else {
  sanu.innerText="x";
   
  turn =true;
  }
  sanu.disabled=true;
  checkwin();



}
)
   

 })

 const checkwin =()=>{
  for( let win of winner){
    let var1=boxes[win[0]].innerText;
    let var2=boxes[win[1]].innerText;
    let var3=boxes[win[2]].innerText;

    if(var1 !=""  && var2  !="" && var3 !=""){
      if(var1==var2 && var2==var3){
        console.log("winner",var1);
        showwinner(var1);
        disablebtn();
        break;

        


    }
    }


 }}
 const  disablebtn =()=>{
  for(let box of boxes){
    box.disabled=true;
  }
 }


 const showwinner =(winner)=>{
  messgebox.classList.remove("hide");
  messgebox.querySelector("p").innerText=` congtulation,${winner} is the winner`;
 }
 const  enablebtn =()=>{
  for(let box of boxes){
box.disabled=false;
    
    box.innerText="";
  }
 }

 

 const resetgame =()=>{
  turn=true;
  enablebtn();
  messgebox.classList.add("hide");
 }
 newgamebtn.addEventListener("click",resetgame);
 resetbtn.addEventListener("click",resetgame);
