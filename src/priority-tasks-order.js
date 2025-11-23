export default class TaskOrder {
    static lowPriority = [];
    static mediumPriority = [];
    static highPriority = [];
    static allPriorities = [];

    static addTask(task){
        TaskOrder.allPriorities.push(task);
    }

    static sortByPriority(tasks){
        TaskOrder.lowPriority = [];
        TaskOrder.mediumPriority = [];
        TaskOrder.highPriority = [];

        tasks.forEach(task => {
            switch(task.priority){
                case 'low':
                    TaskOrder.lowPriority.push(task);
                    break;
                case 'medium':
                    TaskOrder.mediumPriority.push(task);
                    break;
                case 'high':
                    TaskOrder.highPriority.push(task);
                    break;
            }
        });
    }
}