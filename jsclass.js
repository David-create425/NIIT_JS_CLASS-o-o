const input1 = document.querySelector("#nameinput");
const input2 = document.querySelector("#emailinput");
const input3 = document.querySelector("#numberinput");
const input4 = document.querySelector("#passwordinput");
const output1 = document.querySelector("#nameOutput");
const output2 = document.querySelector("#emailOutput");
const output3 = document.querySelector("#numberOutput");
const output4 = document.querySelector("#passwordOutput");


document.querySelector("#hiBtn").addEventListener("click",() => {
    output1.textContent = `Your name is : ${input1.value}!`;
    output2.textContent = `Your email is : ${input2.value}!`;
    output3.textContent = `Your number is : ${input3.value}!`;
    output4.textContent = `Your password is : ${input4.value}!`;
});