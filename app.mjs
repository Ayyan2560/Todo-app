function delete_todo(event){

let ParentContainer = (event.target.parentNode);
 document.querySelector(".output").removeChild(ParentContainer)
}
function edit_todo(event){
    let parent = event.target.parentNode;
    let h4 = parent.querySelector("h4");
    let button = event.target;

    if (button.textContent.trim() === "Edit") {
        // Switch to edit mode
        let input = document.createElement("input");
        input.type = "text";
        input.value = h4.textContent;
        input.className = "edit-input";
        parent.replaceChild(input, h4);
        button.textContent = "Save";
    } else {
        // Save mode
        let input = parent.querySelector("input");
        if (input) {
            let newH4 = document.createElement("h4");
            newH4.textContent = input.value.trim();
            parent.replaceChild(newH4, input);
        }
        button.textContent = "Edit";
    }
}



function Check_todo(todo){
todo.preventDefault();
const userinput = document.querySelector(".todo-input").value.trim();
if (userinput === "") return;
const output = document.querySelector(".output");
 output.innerHTML += `<div> <h4>${userinput}</h4>

 <button onclick="delete_todo(event)"> Delete</button>
<button onclick="edit_todo(event)">Edit</button>



 </div>`

 document.querySelector(".todo-input").value = "";
}
