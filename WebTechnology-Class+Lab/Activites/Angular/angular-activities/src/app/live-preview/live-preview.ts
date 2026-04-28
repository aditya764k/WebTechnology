import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // Required for ngModel

@Component({
  selector: 'app-live-preview',
  standalone: true,
  imports: [FormsModule], 
  templateUrl: './live-preview.html'
})
export class LivePreviewComponent {
  inputText: string = '';
}