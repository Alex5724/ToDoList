// Importuri: Stiluri și Module
import './style.css';

import TaskList from './task-list.js';
import Task from './task.js';
import TaskOrder from './priority-tasks-order.js';
import taskForm from './task-form.js';
import renderTasks from './render-task.js';
import deleteTaskByPriority from './delete-task-by-priority.js';

import ProjectList from './project-list.js';
import Project from './project.js';
import projectForm from './project-form.js';
import renderProject from './render-project.js';
import deleteTaskByProject from './delete-task-by-project.js';

import PriorityTaskRenderer from './priority-task-renderer.js';
import renderHeaderTitle from './render-header-title.js';

import loadData from './loadData.js';


// Variabile globale
export let activeProject = '';

// Inițializare: Butoane principale
const addTaskBtn = document.querySelector('#add');
const addProjectBtn = document.querySelector('#create');

addProjectBtn.addEventListener('click', projectForm);
addTaskBtn.addEventListener('click', taskForm);

// Funcții de inițializare
function setupPriorityFilters() {
  document.querySelector('.low-section').addEventListener('click', PriorityTaskRenderer.loadTasksByLow);
  document.querySelector('.medium-section').addEventListener('click', PriorityTaskRenderer.loadTasksByMedium);
  document.querySelector('.high-section').addEventListener('click', PriorityTaskRenderer.loadTasksByHigh);
  document.querySelector('.all-priorities').addEventListener('click', PriorityTaskRenderer.loadAllTasks);
}

function setupProjectSelection() {
  document.querySelector('#project-list').addEventListener('click', (e) => {
    const clickedLi = e.target.closest('li');
    if (!clickedLi) return;

    const selectedProject = clickedLi.querySelector('span').textContent.trim();
    activeProject = selectedProject;
    renderHeaderTitle(activeProject);

    const filteredTasks = TaskList.getAll().filter(task => task.projectTitle === activeProject);
    renderTasks(filteredTasks);
  });
}

//  Adăugare Task
function handleTaskCreation(e) {
  if (!e.target.classList.contains('task-btn')) return;

  const title = document.querySelector('#form-task-title').value;
  const description = document.querySelector('#form-task-description').value;
  const date = new Date(document.querySelector('#form-task-date').value);
  const priority = document.querySelector('#task-priority').value;

  if (title === '' || isNaN(date) || priority === '') {
    alert('Completati campurile titlu, data si prioritate!');
    return;
  }

  if (!activeProject || ProjectList.projects.length === 0) {
    alert('Adaugati un proiect sau selectati unul!');
    document.querySelector('.task-background').innerHTML = '';
    document.querySelector('.task-background').classList.remove('task-background');
    return;
  }

  const task = new Task(title, description, date, priority, activeProject);
  TaskOrder.addTask(task);
  TaskOrder.sortByPriority(TaskList.getAll());

  loadData.saveTasks(TaskOrder.allPriorities);
  const filteredTasks = TaskList.getAll().filter(task => task.projectTitle === activeProject);
  renderTasks(filteredTasks);

  document.querySelector('.task-background').innerHTML = '';
  document.querySelector('.task-background').classList.remove('task-background');
}

// Adăugare Proiect
function handleProjectCreation(e) {
  if (!e.target.classList.contains('project-btn')) return;

  const title = document.querySelector('#form-project-title').value;
  if (title === '') {
    alert('Titlul este obligatoriu');
    return;
  }

  const project = new Project(title);
  ProjectList.addProject(project);
  renderProject(ProjectList.getProjects());
  loadData.saveProjects(ProjectList.projects);

  activeProject = title;
  renderHeaderTitle(title);
  renderTasks([]);

  document.querySelector('.project-background').innerHTML = '';
  document.querySelector('.project-background').classList.remove('project-background');
}

// DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  setupPriorityFilters();
  setupProjectSelection();

  TaskOrder.allPriorities = loadData.loadTasks().map(task => {
    task.date = new Date(task.date);
    return task;
  });
  TaskOrder.sortByPriority(TaskList.getAll());
  ProjectList.projects = loadData.loadProjects();

  renderTasks(TaskOrder.allPriorities);
  renderProject(ProjectList.projects);
});

// Event Listeners globale
document.addEventListener('click', handleTaskCreation);
document.addEventListener('click', handleProjectCreation);

// Cleanup
deleteTaskByProject();
deleteTaskByPriority();