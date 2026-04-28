import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms'; // Required for ngModel
@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './user-list.html'
})
export class UserListComponent implements OnInit {
  users: any[] = [];
  isLoading: boolean = true; // Bonus: Loading state

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.fetchUsers();
  }

  fetchUsers() {
    this.http.get<any[]>('https://jsonplaceholder.typicode.com/users')
      .subscribe({
        next: (data) => {
          this.users = data;
          this.isLoading = false; // Turn off spinner
        },
        error: (error) => {
          console.error('There was an error!', error);
          this.isLoading = false;
        }
      });
  }
}