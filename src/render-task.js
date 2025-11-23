import trashIcon from './icons/delete_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg';

export default function renderTasks(tasks) {
  const content = document.querySelector('#content');
  content.innerHTML = '';

  tasks.forEach((task) => {
    const zileRamase = Math.ceil((task.date - new Date()) / (1000 * 60 * 60 * 24));

    content.innerHTML += `
      <div class="task" 
           data-title="${task.title}" 
           data-priority="${task.priority}">
        <div id="task-description">
          <div class="${task.priority}"></div>
          <div id="task-details">
            <h1 id="task-title">${task.title}</h1>
            <p id="description">${task.description}</p>
            <p id="due-date">${task.date.toLocaleDateString()} | ${zileRamase} days</p>
          </div>
        </div>
        <img src="${trashIcon}" alt="delete icon" class="delete-task">
      </div>
    `;
  });
}