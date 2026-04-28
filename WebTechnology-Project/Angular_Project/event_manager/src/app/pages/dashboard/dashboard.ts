import { Component } from '@angular/core';
import { TaskFormComponent } from '../../components/task-form/task-form';
import { TaskListComponent } from '../../components/task-list/task-list';
import { UserProfileComponent } from '../../components/user-profile/user-profile';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [TaskFormComponent, TaskListComponent, UserProfileComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {}
