export default function taskForm(){

    const container = document.querySelector('#container');

    const fullScreenBackgroundForm = document.createElement('div');
    fullScreenBackgroundForm.classList.add('task-background');

    const taskContainer = document.createElement('div');
    taskContainer.classList.add('task-container');

    const titleContainer = document.createElement('div');
    titleContainer.classList.add('task-title-container');

    const descriptionContainer = document.createElement('div');
    descriptionContainer.classList.add('task-description-container');

    const dateContainer = document.createElement('div');
    dateContainer.classList.add('task-date-container');

    const priorityContainer = document.createElement('div');
    priorityContainer.classList.add('task-select-container');

    const titleInput = document.createElement('input');
    titleInput.setAttribute('type', 'text');
    titleInput.setAttribute('required', true);
    titleInput.setAttribute('minlength', '2');
    titleInput.setAttribute('maxlength', '40');
    titleInput.setAttribute('name', 'title'); 
    titleInput.setAttribute('id', 'form-task-title'); 
    titleInput.setAttribute('placeholder', 'Your title...'); 

    const descriptionInput = document.createElement('textarea');
    descriptionInput.setAttribute('name', 'description');
    descriptionInput.setAttribute('id', 'form-task-description');
    descriptionInput.setAttribute('rows', '4'); 
    descriptionInput.setAttribute('cols', '40');
    descriptionInput.setAttribute('placeholder', 'Optional, write a description...');
    descriptionInput.setAttribute('required', false);
    descriptionInput.setAttribute('minlength', '10');
    descriptionInput.setAttribute('maxlength', '300');

    const dateInput = document.createElement('input');
    dateInput.setAttribute('type', 'date');
    dateInput.setAttribute('name', 'date');
    dateInput.setAttribute('id', 'form-task-date');
    dateInput.setAttribute('required', true);
    dateInput.setAttribute('min', '2025-01-01'); 

    const submitBtn = document.createElement('button');
    submitBtn.classList.add('task-btn');
    submitBtn.setAttribute('type', 'submit');
    submitBtn.textContent = 'Add Task';

    const selectPriority = document.createElement('select');
    selectPriority.setAttribute('id', 'task-priority');
    selectPriority.setAttribute('name', 'priority');

    const lowPriorityOption = document.createElement('option');
    lowPriorityOption.setAttribute('value', 'low');
    lowPriorityOption.textContent = 'Low';

    const mediumPriorityOption = document.createElement('option');
    mediumPriorityOption.setAttribute('value', 'medium');
    mediumPriorityOption.textContent = 'Medium';

    const highPriorityOption = document.createElement('option');
    highPriorityOption.setAttribute('value', 'high');
    highPriorityOption.textContent = 'High';

    selectPriority.appendChild(lowPriorityOption);
    selectPriority.appendChild(mediumPriorityOption);
    selectPriority.appendChild(highPriorityOption);

    const titleLabel = document.createElement('label');
    titleLabel.classList.add('task-label');
    titleLabel.setAttribute('for', 'task-title');
    titleLabel.textContent = 'Title';

    const descriptionLabel = document.createElement('label');
    descriptionLabel.classList.add('task-label');
    descriptionLabel.setAttribute('for', 'task-description');
    descriptionLabel.textContent = 'Description';

    const dateLabel = document.createElement('label');
    dateLabel.classList.add('task-label');
    dateLabel.textContent = 'Date';
    dateLabel.setAttribute('for', 'task-date');

    const selectPriorityLabel = document.createElement('label')
    selectPriorityLabel.textContent = 'Select priority';
    selectPriorityLabel.classList.add('task-label');
    selectPriorityLabel.setAttribute('for', 'task-priority');

    titleContainer.appendChild(titleLabel);
    titleContainer.appendChild(document.createElement('br'));
    titleContainer.appendChild(titleInput);
    taskContainer.appendChild(titleContainer);

    descriptionContainer.appendChild(descriptionLabel);
    descriptionContainer.appendChild(document.createElement('br'));
    descriptionContainer.appendChild(descriptionInput);
    taskContainer.appendChild(descriptionContainer);

    dateContainer.appendChild(dateLabel);
    dateContainer.appendChild(document.createElement('br'));
    dateContainer.appendChild(dateInput);
    taskContainer.appendChild(dateContainer);

    priorityContainer.appendChild(selectPriorityLabel);
    priorityContainer.appendChild(document.createElement('br'));
    priorityContainer.appendChild(selectPriority);
    taskContainer.appendChild(priorityContainer);

    taskContainer.appendChild(submitBtn);

    fullScreenBackgroundForm.appendChild(taskContainer);
    container.appendChild(fullScreenBackgroundForm);
}