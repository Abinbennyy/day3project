import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-course',
  imports: [],
  templateUrl: './course.html',
  styleUrl: './course.css',
})
export class Course {
  courses = [
    {
    id: 1,
    title: 'GRAPHIC DESIGN',
    description: 'Learn to create creative visuals and professional designs using modern design tools.',
    image: 'gd.jpeg'
    },
    {
      id: 2,
      title: 'UI DESIGN',
      description: 'Learn to design simple, user-friendly, and attractive digital interfaces.',
      image: 'ui.jpg' 
    },
    {
      id: 3,
      title: 'Python Programming',
      description: 'Learn Python to build simple programs, automate tasks, and develop powerful applications.',
      image: 'py.jpeg' 
    },
    {
      id: 3,
      title: 'Python Programming',
      description: 'Learn Python to build simple programs, automate tasks, and develop powerful applications.',
      image: 'py.jpeg' 
    },
    {
      id: 4,
      title: 'Python Programming',
      description: 'Learn Python to build simple programs, automate tasks, and develop powerful applications.',
      image: 'py.jpeg' 
    },
    {
      id: 5,
      title: 'Python Programming',
      description: 'Learn Python to build simple programs, automate tasks, and develop powerful applications.',
      image: 'py.jpeg' 
    },
    {
      id: 6,
      title: 'Python Programming',
      description: 'Learn Python to build simple programs, automate tasks, and develop powerful applications.',
      image: 'py.jpeg' 
    }
  ]
}
