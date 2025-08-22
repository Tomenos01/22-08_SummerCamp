
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LibroListComponent } from './libro-list/libro-list.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LibroListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('LibrosApi');
}
