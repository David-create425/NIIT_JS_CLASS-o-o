
    window.onload = () =>{
      alert("Hello! My name is David.");
    };

    const age = 25;
    console.log(`I am ${age} years old`);

    function isEven(n) {
      return n % 2 === 0;
    }

    console.log("Is 4 even?", isEven(4)); 
    console.log("Is 7 even?", isEven(7)); 


    const colorBtn = document.getElementById("colorBtn");
    colorBtn.addEventListener("click",() => {
      document.body.style.backgroundColor = "lightblue";
      document.body.style.backgroundColor = "darkblue";
    });


    const greetBtn = document.getElementById("greetBtn");
    const nameInput = document.querySelector("#nameInput");
    const greetingMessage = document.querySelector("#greetingMessage");

    greetBtn.addEventListener("click",()=> {
      const userName = nameInput.value;
      greetingMessage.textContent = `Hello, ${userName}! Welcome to the page.`;
    });