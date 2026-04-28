import { Component } from '@angular/core';

@Component({
  selector: 'app-student-profile',
  standalone: true,
  templateUrl: './student-profile.html',
  styleUrls: ['./student-profile.css']
})
export class StudentProfileComponent {
  name: string = 'Alex Johnson';
  course: string = 'Full Stack Web Development';
  // Default image
  profileImage: string = 'https://via.placeholder.com/150/0000FF/808080?Text=Alex'; 

  // Bonus: Function to change the image dynamically
  changeImage() {
    this.profileImage = 'https://via.placeholder.com/150/FF0000/FFFFFF?Text=Alex+New';
  }
}