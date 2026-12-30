import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { NoPageComponent } from './no-page.component';

describe('NoPageComponent', () => {
  let fixture: ComponentFixture<NoPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoPageComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(NoPageComponent);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders a heading and a link back home', () => {
    const compiled: HTMLElement = fixture.nativeElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Page not found');
    expect(compiled.querySelector('a[href="/"]')?.textContent).toContain('Return to the home page');
  });
});
