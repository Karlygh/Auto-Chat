import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { LandingComponent } from './landing.component';

describe('LandingComponent', () => {
  let fixture: ComponentFixture<LandingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [LandingComponent] }).compileComponents();
    fixture = TestBed.createComponent(LandingComponent);
    fixture.detectChanges();
  });

  it('renders all 12 narrative sections in order', () => {
    const ids = Array.from(
      fixture.nativeElement.querySelectorAll('main section[id]'),
    ).map((s: Element) => s.id);

    expect(ids).toEqual([
      'inicio', // hero
      'problema',
      'solucion',
      'como-funciona',
      'demo',
      'beneficios',
      'sectores',
      'planes',
      'confianza',
      'faq',
      'demo-final',
    ]);
  });

  it('shows the main commercial promise in the hero headline', () => {
    const h1: HTMLElement = fixture.nativeElement.querySelector('h1');
    expect(h1.textContent).toMatch(/WhatsApp/i);
    expect(h1.textContent).toMatch(/agenda/i);
  });

  it('has at least one WhatsApp call-to-action link', () => {
    const links: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('a[href^="https://wa.me"]'));
    expect(links.length).toBeGreaterThanOrEqual(3);
  });

  it('renders three pricing plans with the featured one marked', () => {
    const plans = fixture.nativeElement.querySelectorAll('.plan');
    expect(plans.length).toBe(3);
    expect(fixture.nativeElement.querySelectorAll('.plan--featured').length).toBe(1);
  });
});
