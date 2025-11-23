import {setActiveSection } from './state';
import renderTasks from "./render-task";
import TaskOrder from "./priority-tasks-order";
import TaskList from "./task-list";
import { activeProject } from '.';

export default class PriorityTaskRenderer {
  static loadTasksByLow() {
    setActiveSection('low');
    renderTasks(TaskOrder.lowPriority.filter(task => task.projectTitle === activeProject));
  }

  static loadTasksByMedium() {
    setActiveSection('medium');
    renderTasks(TaskOrder.mediumPriority.filter(task => task.projectTitle === activeProject));
  }

  static loadTasksByHigh() {
    setActiveSection('high');
    renderTasks(TaskOrder.highPriority.filter(task => task.projectTitle === activeProject));
  }

  static loadAllTasks() {
    setActiveSection('all');
    renderTasks(TaskList.getAll().filter(task => task.projectTitle === activeProject));
  }
}