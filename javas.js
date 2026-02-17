 let gameActive = true;
    let currenrplayer="X";
    let array=Array(9).fill(null)
    const dom=document.querySelector("#dom");
    
    const result=document.querySelector("#result")
    console.log(array)
    function checkWinner(){
        if(( array[0] === array[3] && array[3] === array[6] && array[0] !=null) ||    
  (array[1]!=null && array[1] === array[4] && array[4] === array[7]) || 
  (array[2]!=null && array[2] === array[5] && array[5] === array[8]) || 
  (array[0]!=null && array[0] === array[4] && array[4] === array[8]) || 
  (array[2]!=null && array[2] === array[4] && array[4] === array[6]) || 
  (array[0]!=null && array[0] === array[1] && array[1] === array[2]) ||
  (array[3]!=null && array[3] === array[4] && array[4] === array[5]) || 
  (array[6]!=null && array[6] === array[7] && array[7] === array[8])){
       result.innerText=`Congratulation ${currenrplayer} Won the Match`
         replay();
     

document.body.appendChild(btn);
       
          
         }
         if(!array.some((e)=> e===null)){
            result.innerText="Game Draw"
                   replay();
         }
   
         
    }
    function handleClick(el){
         if (!gameActive) return;

        const id=Number(el.id)
         if(array[id]!=null) return 
        array[id]=currenrplayer;
        el.innerText=currenrplayer;
        checkWinner();
        currenrplayer=currenrplayer==="X"?"O":"X";

      
        console.log(id);
    }
    function endGame(){

    }
   const replay= function restartGame(){
               const btn = document.createElement("button");
btn.innerText = "Restart Game";


btn.addEventListener("click", () => {
  console.log("click here")
  location.reload();
  
});
document.body.appendChild(btn);
    }