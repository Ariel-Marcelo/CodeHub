import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import portfolioData from '../../shared/data/portfolio-data';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './app.experience.component.html',
  styleUrl: './app.experience.component.sass'
})
export class AppExperienceComponent {
  experiences = portfolioData.experiences;
}
