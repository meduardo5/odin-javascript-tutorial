const container = document.querySelector("#container");

const content = document.createElement("div");
content.classList.add("content");
content.textContent = "This is the glorious text-content!";

container.appendChild(content);

const paragraph1 = document.createElement("p");
paragraph1.setAttribute("style", "color: red;");
paragraph1.textContent = "Hey I'm red!";
container.appendChild(paragraph1);

const header3 = document.createElement("h3");
header3.setAttribute("style", "color: blue;");
header3.textContent = "I'm a blue h3!"
container.appendChild(header3);

const newDiv = document.createElement("div");
newDiv.setAttribute("style", "border: solid black; background-color: pink;");


const header1 = document.createElement("h1");
header1.textContent = "I'm in a div"
newDiv.appendChild(header1);

const paragraph2 = document.createElement("p");
paragraph2.textContent = "ME TOO!";
newDiv.appendChild(paragraph2);

container.appendChild(newDiv);

const btn1 = document.querySelector("#btn1"); // reference button
btn1.onclick = () => alert("Hello World"); // using arrow function

const btn2 = document.querySelector("#btn2");
btn2.addEventListener("click", () => {alert("Hello World");}); // using event listeners

btn1.addEventListener("click", function(e){
    console.log(e);
})

btn1.addEventListener("click", function(e){
    console.log(e.target);
})

btn1.addEventListener("click", function(e){
    e.target.style.background = "yellow";
})

const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
    button.addEventListener("click", (e) => {
        alert(button.id);
        console.log(e.button);
    });
});

newDiv.addEventListener("click", (event) => {
    console.log(`screenX: ${event.screenX} screenY: ${event.screenY}`);
    console.log(`clientX: ${event.clientX} clientY: ${event.clientY}`);
});

const msg = document.getElementById("#message");

msg.addEventListener("keydown", (event) => {
    console.log(event);
    console.log(`Key: ${event.key}, Code: ${event.code}`);
});

msg.addEventListener("keyup", (event) => {
    console.log(event);
});

msg.addEventListener("keypress", (event) => {
    console.log(event);
});

let menu = document.querySelector("#menu");

// example of event delegation
menu.addEventListener("click", (event) => {
    let target = event.target;

    // retrieves the id name assigned to clicked element
    switch(target.id) {
        case 'home':
            console.log('Home menu item was clicked');
            break;
        case 'dashboard':
            console.log('Dashboard menu item was clicked');
            break;
        case 'report':
            console.log('Report menu item was clicked');
            break;
    }
});

let eventBtn = document.querySelector(".btn");

eventBtn.addEventListener("click", function () {
    alert("Mouse Clicked");
});

let clickEvent = new Event("click");

eventBtn.dispatchEvent(clickEvent);

function highlight(elme){
    elme.style.backgroundColor = "yellow";
}

highlight(eventBtn);