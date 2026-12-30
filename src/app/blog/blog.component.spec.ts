import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BlogComponent } from './blog.component';

describe('BlogComponent', () => {
  let fixture: ComponentFixture<BlogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlogComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(BlogComponent);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders featured articles linking to Rock Paper Science', () => {
    const compiled: HTMLElement = fixture.nativeElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Writing & Articles');
    expect(compiled.querySelectorAll('article.card').length).toBe(6);
    const links = compiled.querySelectorAll<HTMLAnchorElement>('article.card a');
    expect(Array.from(links).every((a) => a.href.startsWith('https://rockpaperscience.co.uk/blog/'))).toBe(true);
    expect(Array.from(links).every((a) => a.getAttribute('rel') === 'noopener noreferrer')).toBe(true);
  });

  it('filters articles by theme', () => {
    fixture.componentInstance.setTheme('climate');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('article.card').length).toBe(2);

    fixture.componentInstance.setTheme('all');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('article.card').length).toBe(6);
  });
});
