const title = document.querySelector("title");
title.textContent = "Welcome!";
title.style.color ="purple";
title.style.backgroundColor ="white";
title.classList.add("big");
title.classList.remove("big");
title.classList.toggle("hidden");
title.innerHTML = "<b>Bold</b> Welcome";

const note1 = document.querySelector(".note1");
note1.style.color ="red";
note1.style.backgroundColor = "pink";
const note2 = document.querySelector(".note2");
note2.style.color ="red";
note2.style.backgroundColor = "pink";

const btn = document.querySelector("#btn");
btn.style.backgroundColor = "lightblue"
btn.style.color = "red"
btn.style.borderRadius ="10px"
btn.style.width ="80px"
btn.style.height ="50px"
btn.style.fontSize ="15px"
btn.addEventListener("click", function () {
    alert("you clicked me");
});