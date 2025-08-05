let h2 = document.querySelector("#paragraph");
let btn = document.querySelector("#btn");
let timer = document.querySelector("#time");
let input = document.querySelector("#input");
let calculatedWpm  = document.querySelector("#wpm");
let accuracyDisplay = document.querySelector("#accuracy")

input.disabled = true

let url = "https://catfact.ninja/fact";

async function myApi() {
  let fact = "";

  // Keep fetching until fact is long enough
  while (fact.length < 200) {
    let data = await fetch(url);
    let response = await data.json();
    fact = response.fact;
  }

  // Remove unwanted characters
  let unwanted = /[!-@#$%^&*1234567890.°’]/g;
  let cleanedFact = fact.replace(unwanted, "");

  // Wrap each character in a span
  let wrapped = "";
  for (let char of cleanedFact) {
    wrapped += `<span>${char}</span>`;
  }

  h2.innerHTML = wrapped.toLowerCase();

                            // timer part 
let countdown;
let time = 60;

     clearInterval(countdown);
     time = 60;0
     
    input.value = "";
    input.disabled = false;
    calculatedWpm.textContent = "";
    accuracyDisplay.textContent = ""
    countdown = setInterval(function(){
       
    time--;
    timer.textContent = time;
    if(time < 1){
    clearInterval(countdown);
    
    input.disabled = true;

    let typedText = input.value;
    let totalChar = typedText.length;
    let totalWords = totalChar / 5;
    let timeInMinute = 60/60;
    let wpm = Math.round(totalWords / timeInMinute);
    calculatedWpm.textContent = wpm;

    // accuracy 
    let correct = 0;
let paragraphSpans = h2.querySelectorAll("span");
let userText = input.value;

for (let i = 0; i < userText.length; i++) {
    if (userText[i] === paragraphSpans[i]?.innerText) {
        correct++;
    }
}

// Avoid division by zero
let totalTyped = userText.length;
let accuracy = totalTyped > 0 ? Math.round((correct / totalTyped) * 100) : 0;

// Show accuracy
accuracyDisplay.textContent = `${accuracy}%`;
}
},1000)


}
btn.addEventListener("click",myApi())


  

input.addEventListener("input", function(){
    let spans = h2.querySelectorAll("span"); // ✅ All spans
    let inputText = input.value;

    for(let i = 0; i < spans.length; i++){
        if(inputText[i] == null){
            spans[i].style.color = "white";  // Default color
        } else if(spans[i].innerText === inputText[i]){
            spans[i].style.color = "grey";  // Correct
        } else {
            spans[i].style.color = "red";    // Incorrect
        }
    }
});
