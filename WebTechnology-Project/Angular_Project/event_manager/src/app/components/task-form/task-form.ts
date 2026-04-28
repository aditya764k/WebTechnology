import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-form.html'
})
export class TaskFormComponent {

  title = '';
  description = '';

  constructor(private taskService: TaskService){}

  addTask(){

    if(!this.title) return;

    const task = {
      id: Date.now(),
      title: this.title,
      description: this.description,
      completed:false
    }

    this.taskService.addTask(task);

    this.title='';
    this.description='';
  }

}