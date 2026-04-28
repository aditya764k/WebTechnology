import { Component } from '@angular/core';
import { TaskListComponent } from '../../components/task-list/task-list';

@Component({
  selector: 'app-completed',
  standalone: true,
  imports: [TaskListComponent],
  templateUrl: './completed.html',
  styleUrl: './completed.css',
})
export class Completed {}
