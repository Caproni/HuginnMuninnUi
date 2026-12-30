import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CvComponent } from './cv.component';

describe('CvComponent', () => {
  let fixture: ComponentFixture<CvComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CvComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CvComponent);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the CV sections and local images', () => {
    const compiled: HTMLElement = fixture.nativeElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Edmund Bennett');
    expect(compiled.textContent).toContain('Work Experience');
    expect(compiled.textContent).toContain('Education');
    expect(compiled.textContent).not.toContain('into into');
    const images = compiled.querySelectorAll('img');
    expect(images.length).toBe(5);
    expect(Array.from(images).every((img) => img.getAttribute('src')?.startsWith('assets/cv/'))).toBe(true);
  });
});
