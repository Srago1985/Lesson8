const task = document.getElementById('task');
const addTaskButton = document.getElementById('addTask');
const taskList = document.getElementById('taskList');

task.onkeyup = function (e) {
    if (e.key === 'Enter') {
        addTask();
    }
}

addTaskButton.onclick = addTask;
addTaskButton.style.marginLeft = '10px';


function addTask() {
    const text = task.value.trim();
    if (text) {
        const li = document.createElement('li');
        const buttonDelete = createDeleteButton();
        li.append(text, buttonDelete);
        taskList.append(li);
    }
    task.value = '';
}
