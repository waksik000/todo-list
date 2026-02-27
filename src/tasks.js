export let tasks = [
    {
        id:1, text:'Купить хлеб', completed:false,
    },
    {
        id:2, text:'Выкинуть мусор', completed:true,
    }
]
let currentId = 3

export function render() {
    const taskList = document.querySelector('#taskList')
    taskList.innerHTML = ''

    tasks.forEach(task => {
        const taskItem = document.createElement('div')
        taskItem.classList.add('task')


        const taskText = document.createElement('span')
        taskText.textContent = task.text
        if (task.completed) {
            taskText.classList.add('completed')
        }

        const completeBtn = document.createElement('button')
        completeBtn.textContent = 'Выполнено'
        completeBtn.classList.add('complete__button')
        completeBtn.onclick = () => toggleComplete(task.id)

        const deleteBtn = document.createElement('button')
        deleteBtn.textContent = 'Удалить'
        deleteBtn.classList.add('delete__button')
        deleteBtn.onclick = () => deleteTask(task.id)

        taskItem.appendChild(taskText)
        taskItem.appendChild(completeBtn)
        taskItem.appendChild(deleteBtn)
        taskList.appendChild(taskItem)
    })
}


export function addTask() {
    const input = document.querySelector('#newTaskInput')
    const text = input.value.trim()
    if (text) {
        tasks.push({id: currentId, text:text, completed:false})
        currentId += 1
        input.value = ''
        render()
        updateCounter()
    }
}

export function toggleComplete(id) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      tasks[i].completed = !tasks[i].completed
      break
    }
  }
  render()
  updateCounter()
}

export function deleteTask(id) {
    const index = tasks.findIndex(task => task.id === id)
    if (index != -1){
        tasks.splice(index,1)
    }
    render()
    updateCounter()
}

export function updateCounter() {
    const total = tasks.length
    const completed = tasks.filter(task => task.completed).length
    const counterEl = document.querySelector('#counter')
    if (counterEl) {
    counterEl.textContent = `Всего задач: ${total}, Выполнено: ${completed}`
  }
}