import trashIcon from './icons/delete-icon2.svg';

export default function renderProject(projects) {
    const containerList = document.querySelector('#project-list');

    containerList.innerHTML = '';

    projects.forEach((project) => {
        containerList.innerHTML += `
        <li class='project'><span>${project.title} </span><img src="${trashIcon}" alt="delete icon" data-title="${project.title}" class='delete-project'></li>
        `
    });
}