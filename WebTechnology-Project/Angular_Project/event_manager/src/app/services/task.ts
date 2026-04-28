import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})

export class TaskService {

  tasks: Task[] = [];

  constructor() {
    if (typeof localStorage !== 'undefined') {
      const data = localStorage.getItem('tasks');
      if(data){
        this.tasks = JSON.parse(data);
      }
    }
  }

  getTasks(){
    return this.tasks;
  }

  addTask(task: Task){
    this.tasks.push(task);
    this.save();
  }

  deleteTask(id:number){
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.save();
  }

  toggleTask(id:number){
    const task = this.tasks.find(t => t.id === id);
    if(task){
      task.completed = !task.completed;
    }
    this.save();
  }

  save(){
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }
  }

}