import TaskList from "./task-list";
import renderTasks from "./render-task";
import TaskOrder from "./priority-tasks-order";
import { activeSection } from "./state";
import { activeProject } from ".";
import loadData from "./loadData";

export default function deleteTaskByPriority() {
  const content = document.querySelector('#content');

  content.addEventListener('click', (e) => {
    if (!e.target.classList.contains('delete-task')) return;

    const taskElement = e.target.closest('.task');
    if (!taskElement) return;

    const title = taskElement.dataset.title;
    const priority = taskElement.dataset.priority;

    const taskToDelete = TaskOrder.allPriorities.find(task =>
      task.title === title && task.priority === priority
    );

    if (!taskToDelete) return;

    loadData.saveTasks(TaskOrder.allPriorities.filter(task => task !== taskToDelete));
    TaskOrder.allPriorities = loadData.loadTasks().map(task => {
      task.date = new Date(task.date);
      return task;
    });
    TaskOrder.sortByPriority(TaskOrder.allPriorities);

    switch (activeSection) {
      case 'low':
        renderTasks(TaskOrder.lowPriority.filter(task => task.projectTitle === activeProject));
        break;
      case 'medium':
        renderTasks(TaskOrder.mediumPriority.filter(task => task.projectTitle === activeProject));
        break;
      case 'high':
        renderTasks(TaskOrder.highPriority.filter(task => task.projectTitle === activeProject));
        break;
      default:
        renderTasks(TaskList.getAll().filter(task => task.projectTitle === activeProject));
    }
  });
}