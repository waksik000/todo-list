import './style.css'
import { render, addTask, updateCounter  } from './tasks.js'
document.querySelector('#app').innerHTML = `
  <div>
    <h1>Todo list</h1>
    <input type='text' id='newTaskInput'>
    <button id='addButton'>Добавить</button>
    <div id='taskList'></div>
    <div id='counter'></div>
  </div>
`
document.querySelector('#addButton').addEventListener('click', addTask);
render()
updateCounter()