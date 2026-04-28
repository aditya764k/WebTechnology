import { Component } from '@angular/core';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css'
})
export class UserProfileComponent {
  studentName: string = "Aditya";
  course: string = "B.Tech AI & ML";
  profileImg: string = "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";

  changeImage() {
    this.profileImg = "https://cdn-icons-png.flaticon.com/512/1088/1088537.png";
  }
}
