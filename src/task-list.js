import TaskOrder from "./priority-tasks-order";

export default class TaskList {

  static getAll(){
    return TaskOrder.allPriorities;
  }
  static getAllLow(){
    return TaskOrder.lowPriority;
  }
  static getAllMedium(){
    return TaskOrder.mediumPriority;
  }
  static getAllHigh(){
    return TaskOrder.highPriority;
  }
}