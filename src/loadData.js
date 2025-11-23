export default class loadData {
    static saveTasks(tasks){
        localStorage.setItem('TaskOrder.allPriorities', JSON.stringify(tasks));
    }
    static loadTasks(){
        return JSON.parse(localStorage.getItem('TaskOrder.allPriorities')) || [];
    }
    static saveProjects(projects){
        localStorage.setItem('ProjectList.projects', JSON.stringify(projects));
    }
    static loadProjects(){
        return JSON.parse(localStorage.getItem('ProjectList.projects')) || [];
    }
}