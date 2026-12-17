import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import portfolioData from '../../shared/data/portfolio-data';
import Sections from '../../shared/constants/Sections';

@Component({
  selector: 'app-social-media',
  standalone: true,
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.social-media.component.html',
  styleUrl: './app.social-media.component.sass'
})
export class AppSocialMediaComponent {

  readonly currentSection = input<string>(Sections[0].id);

  protected readonly sections = Sections;

  protected readonly profile = signal(portfolioData.profile);

  private readonly rawSocialLinks = signal(portfolioData.socialLinks);

  protected readonly socialLinks = computed(() =>
    this.rawSocialLinks().map(link => {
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
    })
  );

}
