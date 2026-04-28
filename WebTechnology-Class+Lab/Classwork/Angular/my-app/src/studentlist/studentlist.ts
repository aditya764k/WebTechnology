import { Component } from '@angular/core';
import { StudentService } from '../Services/student-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-studentlist',
  imports: [CommonModule],
  templateUrl: './studentlist.html',
  styleUrl: './studentlist.css',
})
export class Studentlist {
  students: any[] = []; // any[] => stores any type of data // later this will hold student data from services

  constructor(private studentService: StudentService) {}

  ngOnInit(){
    this.students = this.studentService.getStudents();
    console.log(this.students);
  }
}
