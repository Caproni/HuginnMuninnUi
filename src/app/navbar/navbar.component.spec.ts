import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { NavbarComponent } from './navbar.component';

describe('NavbarComponent', () => {
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(NavbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders the primary navigation links', () => {
    const links: NodeListOf<HTMLAnchorElement> = fixture.nativeElement.querySelectorAll('.navbar-nav a');
    const hrefs = Array.from(links).map((a) => a.getAttribute('href'));
    expect(hrefs).toContain('/cv');
    expect(hrefs).toContain('/projects');
    expect(hrefs).toContain('/blog');
    expect(hrefs).toContain('/contact');
    expect(fixture.nativeElement.querySelector('a[href="https://rockpaperscience.co.uk"]')?.getAttribute('rel')).toBe(
      'noopener noreferrer'
    );
  });

  it('does not throw when closing a collapsed navbar', () => {
    expect(() => component.closeNavbar()).not.toThrow();
  });
});
