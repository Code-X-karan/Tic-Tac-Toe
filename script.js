let boxes=document.querySelectorAll('.box');  //acess all input buttons
let reset_game=document.querySelector('#reset-btn') //for reset progress
message=document.querySelector('#win')
message2=document.querySelector('#tie')
let count=0;
 const win_possibility=
 [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [0,4,8]

 ]
 const reset=()=>
 { 
      count=0;
       winner_found = false;
      for( box of boxes)
    {
      
        turn=true;
        enable();
        box.innerText='';
        message.innerText='';
        message2.innerText='';
    }
 }
 const disable=()=>
 {
    for( box of boxes)
    {
        box.disabled=true;
    }
 }
const enable=()=>
{
for( box of boxes)
    {
        box.disabled=false;
        box.innerText='';
    }
}
const showTie=()=>
{
     message.innerText=`Match Tie`;
}

let winner_found=false;

 const displaywinner=(person)=>
 { 
    
    message.innerText=`🥳 Congralutions Winner is ${person} 🎉`;
  

    disable();
    // window.document.querySelector('.winner').style.display='';

 }
 const winner=()=>
 {
    for(let el of win_possibility)
    {
        let val1=boxes[el[0]].innerText;
        let val2=boxes[el[1]].innerText;
        let val3=boxes[el[2]].innerText;
   
        
        if(val1!="" && val2!="" && val3!="")
    {
        if(val1===val2 && val2===val3)
        {
            winner_found=true;
            displaywinner(val1); 
            
        }
  
        
    }
   

    }

    if (!winner_found && count === 9) {
        showTie();
    }
   
  
 }
 let turn=true;
boxes.forEach((box,index)=>
{
    box.addEventListener("click",()=>
    {  
        if(turn)
        {
            box.innerText='O';
             box.style.color='red';
            turn=false;
        }
        else{
            box.innerText='X';
            box.style.color='blue';
            turn=true;
        }
    box.disabled=true;
    count++;
    console.log(count)
    winner();
    })
})
reset_game.addEventListener('click',reset)
