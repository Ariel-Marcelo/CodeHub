import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  signal,
  viewChild
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { debounceTime, fromEvent } from 'rxjs';
import { AppAboutComponent } from '../components/app.about/app.about.component';
import { AppExperienceComponent } from '../components/app.experience/app.experience.component';
import { AppProyectComponent } from '../components/app.proyect/app.proyect.component';
import { AppSocialMediaComponent } from '../components/app.social-media/app.social-media.component';
import Sections from '../shared/constants/Sections';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    AppAboutComponent,
    AppExperienceComponent,
    AppProyectComponent,
    AppSocialMediaComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.component.html',
  styleUrl: './home.component.sass'
})
export class HomeComponent implements AfterViewInit {

  private readonly aboutComponent = viewChild(AppAboutComponent, { read: ElementRef });
  private readonly projectComponent = viewChild(AppProyectComponent, { read: ElementRef });
  private readonly experienceComponent = viewChild(AppExperienceComponent, { read: ElementRef });

  protected readonly visibleSection = signal<string>(Sections[0].id);

  constructor() {
    fromEvent(window, 'scroll')
      .pipe(debounceTime(100), takeUntilDestroyed())
      .subscribe(() => this.handleMainContentScroll());
  }

  ngAfterViewInit(): void {
    this.detectVisibleSection();
  }

  handleMainContentScroll(): void {
    this.detectVisibleSection();
  }

  detectVisibleSection(): void {
    const aboutEl = this.aboutComponent()?.nativeElement as HTMLElement | undefined;
    const projectEl = this.projectComponent()?.nativeElement as HTMLElement | undefined;
    const experienceEl = this.experienceComponent()?.nativeElement as HTMLElement | undefined;

    if (!aboutEl || !projectEl || !experienceEl) {
      return;
    }

    const sections = [
      { rect: aboutEl.getBoundingClientRect(), id: Sections[0].id },
      { rect: projectEl.getBoundingClientRect(), id: Sections[1].id },
      { rect: experienceEl.getBoundingClientRect(), id: Sections[2].id },
    ];

    const closestSection = sections.reduce((closest, section) =>
      Math.abs(section.rect.top) < Math.abs(closest.rect.top) ? section : closest
    );

    this.visibleSection.set(closestSection.id);
  }
}
