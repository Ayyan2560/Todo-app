let myarray = [];
function Check_todo(event){
    event.preventDefault();
const username = document.querySelector(".todo-input").value;
 myarray.unshift(username);

document.querySelector(".todo-input").value = ""
    let resultcontainer = document.querySelector(".result")
    resultcontainer.innerHTML = ""
    for (let i = 0; i < myarray.length; i++) {
        resultcontainer.innerHTML += `<h2>${myarray[i]}</h2>`
        
    }
}