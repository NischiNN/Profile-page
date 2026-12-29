import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppComponent } from './app.component';
import { ContactComponent } from './contact.component';
import { ExperienceComponent } from './experience.component';
import { HeroComponent } from './hero.component';
import { CountUpDirective, RevealDirective, ScrollProgressDirective } from './motion.directives';
import { PathComponent } from './path.component';
import { ProcessComponent } from './process.component';
import { ToolkitComponent } from './toolkit.component';
import { roles } from './profile.data';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule
      ],
      declarations: [
        AppComponent,
        HeroComponent,
        ProcessComponent,
        ExperienceComponent,
        PathComponent,
        ToolkitComponent,
        ContactComponent,
        CountUpDirective,
        RevealDirective,
        ScrollProgressDirective
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the name and every experience area', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('app-hero')?.textContent).toContain('Nischitha N');
    expect(page.querySelectorAll('#clients .card').length).toBe(fixture.componentInstance.stories.length);
    expect(page.querySelectorAll('#experience .sheet').length).toBe(roles.length);
  });

  it('should show the chosen step and stop the automatic tour', () => {
    const fixture = TestBed.createComponent(ProcessComponent);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    page.querySelectorAll<HTMLButtonElement>('button')[3].click();
    fixture.detectChanges();
    expect(page.querySelector('li.active h3')?.textContent).toBe('Manual Test Results');
    expect(fixture.componentInstance.playing).toBeFalse();
  });
});
