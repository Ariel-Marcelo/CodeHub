import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import portfolioData from '../../shared/data/portfolio-data';

@Component({
  selector: 'app-project',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './app.proyect.component.html',
  styleUrl: './app.proyect.component.sass'
})
export class AppProyectComponent {
  projects = portfolioData.projects;
}
