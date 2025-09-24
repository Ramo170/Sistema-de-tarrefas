function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();
    if (taskText === '') return;
    const li = document.createElement("li");
    li.textContent = taskText;

    //Marcar como concluído
    li.addEventListener("click", ()=>{
        li.classList.toggle("done");
    });

    //Botão remover
    const remmoveBtn = document.createElement("button");
    remmoveBtn.textContent = "X"
    remmoveBtn.onclick = () => li.remove();
    li.appendChild(remmoveBtn);
    document.getElementById("taskList").appendChild(li);
    input.value = "";
}