import TaskOrder from "./priority-tasks-order";
import renderTasks from "./render-task";
import renderProject from "./render-project";
import ProjectList from "./project-list";
import renderHeaderTitle from "./render-header-title";
import loadData from "./loadData";

export default function deleteTaskByProject() {
  const containerList = document.querySelector('#project-list');

  containerList.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-project')) {
      const projectElement = e.target.closest('li');
      if (!projectElement) return;

      const title = projectElement.querySelector('span').textContent.trim();

      loadData.saveProjects(ProjectList.projects.filter(project => project.title !== title));
      ProjectList.projects = loadData.loadProjects();
      renderProject(ProjectList.projects);

      loadData.saveTasks(TaskOrder.allPriorities.filter(task => task.projectTitle !== title));
      TaskOrder.allPriorities = loadData.loadTasks().map(task => {
        task.date = new Date(task.date);
        return task;
      });
      TaskOrder.sortByPriority(TaskOrder.allPriorities);
      renderTasks(TaskOrder.allPriorities);

      setTimeout(() => {
        renderHeaderTitle('Project deleted!');
      }, 0);
    }
  });
}