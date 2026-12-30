import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the positioning statement, proof points and primary CTA', () => {
    const compiled: HTMLElement = fixture.nativeElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('We are Huginn // Muninn');
    expect(compiled.textContent).toContain('survive contact with production');
    expect(compiled.textContent).toContain('£16m/yr');
    expect(compiled.querySelector('a[href="/contact"]')?.textContent).toContain('Discuss a project');
    expect(compiled.textContent).toContain('Maritime physical simulation');
  });

  it('renders selected work and latest Rock Paper Science articles', () => {
    const compiled: HTMLElement = fixture.nativeElement;
    expect(compiled.querySelectorAll('a[href^="/projects/"]').length).toBeGreaterThanOrEqual(3);
    expect(compiled.querySelectorAll('a[href^="https://rockpaperscience.co.uk/blog/"]').length).toBe(3);
  });
});
