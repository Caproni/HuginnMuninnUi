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

  it('renders the updated CV sections, local images and PDF download', () => {
    const compiled: HTMLElement = fixture.nativeElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Dr. Edmund Bennett, PhD MMATH');
    expect(compiled.textContent).toContain('Principal Data Scientist and Work Group Lead');
    expect(compiled.textContent).toContain('Automated Report Creator');
    expect(compiled.textContent).toContain('Exotic Order in Magnetic Systems from Majorana Fermions');
    expect(compiled.textContent).toContain('References available on request');
    expect(compiled.querySelector('a[href="assets/EdmundBennettCv_20250516.pdf"]')?.hasAttribute('download')).toBe(
      true
    );
    const images = compiled.querySelectorAll('img');
    expect(images.length).toBe(5);
    expect(Array.from(images).every((img) => img.getAttribute('src')?.startsWith('assets/cv/'))).toBe(true);
  });
});
