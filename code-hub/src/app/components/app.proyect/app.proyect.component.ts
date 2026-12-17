import { Component } from '@angular/core';
import portfolioData from '../../shared/data/portfolio-data';

@Component({
  selector: 'app-project',
  standalone: true,
  imports: [],
  templateUrl: './app.proyect.component.html',
  styleUrl: './app.proyect.component.sass'
})
export class AppProyectComponent {
  projects = portfolioData.projects;
}
