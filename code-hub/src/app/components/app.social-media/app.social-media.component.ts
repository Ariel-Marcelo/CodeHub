import { Component, Input } from '@angular/core';
import { NgFor, NgClass, NgIf } from '@angular/common';
import portfolioData from '../../shared/data/portfolio-data';
import Sections from '../../shared/constants/Sections';

@Component({
  selector: 'app-social-media',
  standalone: true,
  imports: [NgFor, NgClass, NgIf],
  templateUrl: './app.social-media.component.html',
  styleUrl: './app.social-media.component.sass'
})
export class AppSocialMediaComponent {

  @Input() currentSection!: string;

  protected readonly Sections = Sections;

  profile = portfolioData.profile;

  socialLinks = portfolioData.socialLinks.map(link => {
    const normalized = link.name.toLowerCase();
    const icon =
      link.icon ||
      (normalized === 'email' || normalized === 'mail'
        ? 'fas fa-envelope'
        : normalized === 'website' || normalized === 'web'
          ? 'fas fa-globe'
          : `fab fa-${normalized}`);

    return {
      ...link,
      icon
    };
  });

}
