let input = document.querySelector("#display");
let buttons = document.querySelectorAll('.btn');
buttons.forEach(function(btn){
    btn.addEventListener("click",function(){
        let result = btn.innerText
        if(result === "="){
            input.value = eval(input.value);
        }else if(result === "C"){
            input.value = ""
        }else{
            input.value += result
        }
    })

});
document.addEventListener("keydown",function(val){
    if(val.key === "Enter"){
        console.log("enter pressed")
        input.value = eval(input.value);

    }else if(val.key === "c" || val.key === "C"){
        input.value = ""
    }
    else if("0123456789-+*/".includes(val.key)){
        input.value += val.key;
        

    }else if(val.key === "Shift" || val.key === "Control" || val.key === "Alt"){
        input.value = input.value

    }else if(val.key === "Backspace"){
          input.value =  input.value.slice(0,-1)
    }else if("qwertyuiopasdfghjklzxcvbnm".includes(val.key)){
        alert("please enter number")
    }
    else{
        input.value += val.key;
    }
})