import { Injectable } from '@angular/core';
import { get } from 'node:http';

@Injectable({
  providedIn: 'root',
})
export class StudentService {

  students = [
    {name: 'John Doe', age: 20, grade: 'A'},
    {name: 'Jane Smith', age: 22, grade: 'B'},
    {name: 'Michael Johnson', age: 19, grade: 'A'},
    {name: 'Emily Davis', age: 21, grade: 'C'},
  ];

  getStudents() {
    return this.students;
  }
}


