export default function projectForm(){

    const container = document.querySelector('#container');

    const fullScreenBackgroundForm = document.createElement('div');
    fullScreenBackgroundForm.classList.add('project-background');

    const projectContainer = document.createElement('div');
    projectContainer.classList.add('project-container');

    const titleContainer = document.createElement('div');
    titleContainer.classList.add('project-title-container');

    const titleInput = document.createElement('input');
    titleInput.setAttribute('type', 'text');
    titleInput.setAttribute('required', true);
    titleInput.setAttribute('minlength', '2');
    titleInput.setAttribute('maxlength', '40');
    titleInput.setAttribute('name', 'title'); 
    titleInput.setAttribute('id', 'form-project-title'); 
    titleInput.setAttribute('placeholder', 'Your title...'); 

    const submitBtn = document.createElement('button');
    submitBtn.classList.add('project-btn');
    submitBtn.setAttribute('type', 'submit');
    submitBtn.textContent = 'Add Project';

    const titleLabel = document.createElement('label');
    titleLabel.classList.add('project-label');
    titleLabel.setAttribute('for', 'project-title');
    titleLabel.textContent = 'Title';

    titleContainer.appendChild(titleLabel);
    titleContainer.appendChild(document.createElement('br'));
    titleContainer.appendChild(titleInput);
    projectContainer.appendChild(titleContainer);
    projectContainer.appendChild(submitBtn);

    fullScreenBackgroundForm.appendChild(projectContainer);
    container.appendChild(fullScreenBackgroundForm);
}