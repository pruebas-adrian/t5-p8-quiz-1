import "./style.css";

const div = document.createElement("div");
const h2 = document.createElement("h2");
const p = document.createElement("p");
const ul = document.createElement("ul");
const divFooter = document.createElement("div");
const button1 = document.createElement("button");
const button2 = document.createElement("button");
const answer1 = document.createElement("button");
const answer2 = document.createElement("button");
const answer3 = document.createElement("button");
const answer4 = document.createElement("button");
const li1 = document.createElement("li");
const li2 = document.createElement("li");
const li3 = document.createElement("li");
const li4 = document.createElement("li");

div.className = "container";
h2.textContent = "Quiz Question";
p.textContent = "What is the capital of France?";

ul.className = "container-answers";

answer1.textContent = "London";
answer1.className = "answer-btn";
li1.append(answer1);

answer2.textContent = "Berlin";
answer2.className = "answer-btn";
li2.append(answer2);

answer3.textContent = "París";
answer3.className = "answer-btn";
li3.append(answer3);

answer4.textContent = "Madrid";
answer4.className = "answer-btn";
li4.append(answer4);

divFooter.className = "container-footer";

button1.innerText = "Previous";
button1.className = "footer-btn";

button2.textContent = "Next";
button2.className = "footer-btn";

document.body.append(div);
ul.append(li1, li2, li3, li4);
divFooter.append(button1,button2);
div.append(h2, p, ul,divFooter);
