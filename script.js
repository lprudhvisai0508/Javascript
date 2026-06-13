// function changeText(){
//     document.getElementById("title").innerHTML = "Dom changing";
// }
// function showName(){
//     document.getElementById("title").innerHTML = document.getElementById("input").value;
// }
function increment() {
    let value = parseInt(document.getElementById("input").value) || 0;
    value++;
    document.getElementById("input").value = value;
    document.getElementById("title").innerHTML = value;
}

function decrement() {
    let value = parseInt(document.getElementById("input").value) || 0;
    value--;
    document.getElementById("input").value = value;
    document.getElementById("title").innerHTML = value;
}
function addTask() {
    let task = document.getElementById("taskInput").value;

    if (task.trim() === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");
    li.textContent = task;

    document.getElementById("taskList").appendChild(li);

    document.getElementById("taskInput").value = "";
}
function ask(){
    let name = document.getElementById("nameInput").value;
    if(name){
        alert("Hello, " + name + "!");
    } else {
        alert("Hello, stranger!");
    }
}
function age(){
    let age = document.getElementById("ageInput").value;
    if(age < 18){
        alert("You are a minor.");
    } else if(age >= 18 && age < 65){
        alert("You are an adult.");
    } else {
        alert("You are a senior.");
    }
}
function Hola(){
    let language = document.getElementById("outinput").value.toLowerCase();
    if(language === "english"){
        alert("Hello!");
    } else if(language === "spanish"){
        alert("¡Hola!");
    } else if(language === "french"){
        alert("Bonjour!");
    } else {
        alert("Language not supported.");
    }
}
function addStudent() {
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let course = document.getElementById("course").value;

    if (!name || !age || !course) {
        alert("Please fill all fields");
        return;
    }

    let li = document.createElement("li");
    li.textContent = `${name} | ${age} | ${course}`;

    document.getElementById("studentList").appendChild(li);

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("course").value = "";
}
