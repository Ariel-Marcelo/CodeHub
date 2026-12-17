import { Component } from '@angular/core';
import portfolioData from '../../shared/data/portfolio-data';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  templateUrl: './app.experience.component.html',
  styleUrl: './app.experience.component.sass'
})
export class AppExperienceComponent {
  experiences = portfolioData.experiences;
}
