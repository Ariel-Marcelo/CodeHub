import { Component } from '@angular/core';
import portfolioData from '../../shared/data/portfolio-data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './app.about.component.html',
  styleUrl: './app.about.component.sass'
})
export class AppAboutComponent {
  about = portfolioData.about;
}
