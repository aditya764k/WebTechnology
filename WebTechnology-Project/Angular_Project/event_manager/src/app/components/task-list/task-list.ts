import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.html'
})
export class TaskListComponent {
  @Input() filter: 'all' | 'completed' = 'all';

  constructor(public taskService: TaskService){}

  get tasks() {
    if (this.filter === 'completed') {
      return this.taskService.tasks.filter(t => t.completed);
    }
    return this.taskService.tasks;
  }
}