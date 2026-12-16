import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import portfolioData from '../../shared/data/portfolio-data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './app.about.component.html',
  styleUrl: './app.about.component.sass'
})
export class AppAboutComponent {
  about = portfolioData.about;
}
