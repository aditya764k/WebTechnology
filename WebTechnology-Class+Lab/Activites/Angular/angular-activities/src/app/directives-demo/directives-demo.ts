import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Required for directives
import {FormsModule} from '@angular/forms'; // Required for ngModel
@Component({
  selector: 'app-directives-demo',
  standalone: true,
  imports: [CommonModule, FormsModule,],
  templateUrl: './directives-demo.html',
  styles: [`
    .highlight { background-color: yellow; font-weight: bold; }
    .normal { background-color: lightgray; }
    .box { padding: 10px; margin: 5px; border: 1px solid black; }
  `]
})
export class DirectivesDemoComponent {
  showDiv: boolean = true;
  items: string[] = ['Angular', 'React', 'Vue'];
  isHighlighted: boolean = false;
  dynamicColor: string = 'lightblue';

  toggleVisibility() { this.showDiv = !this.showDiv; }
  toggleHighlight() { this.isHighlighted = !this.isHighlighted; }
}