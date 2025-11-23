export default class ProjectList {
    static projects = [];

    static addProject(project){
        ProjectList.projects.push(project);
    }

    static getProjects(){
        return ProjectList.projects;
    }
}