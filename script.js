let btn = document.querySelector('#btn');
let input = document.querySelector('#input'); 

btn.addEventListener('click', function() {
    inputValue = input.value;
    if(inputValue){
        let li = document.createElement("li");
        li.textContent = `${inputValue}`;
       let container =  document.querySelector(".container");
       container.appendChild(li)
        li.classList.add("liClass");
        let delBtn = document.createElement("button");
        delBtn.textContent = "Remove";
        li.appendChild(delBtn);
        delBtn.classList.add("delBtn");
        input.value = "";
        delBtn.addEventListener("click",function(){
            li.remove()
        })
        


    }else{
        alert("please enter task")
    }

});
let body = document.querySelector("body");
let h1 = document.querySelector("h1");
let icon = document.querySelector("i");
let flag = true;
icon.addEventListener("click",function(){
    if(flag === true){
        body.style.backgroundColor = "black";
    icon.style.color = "white";
    h1.style.color = "white";
    flag =false;
    }else{
        body.style.backgroundColor = "white";
    icon.style.color = "black";
    h1.style.color = "black"
    flag =true;
    }
})


