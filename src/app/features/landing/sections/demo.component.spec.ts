import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { DemoComponent } from './demo.component';
import { AssistantService } from '@core/services/assistant.service';

describe('DemoComponent (WhatsApp ↔ Google Calendar)', () => {
  let fixture: ComponentFixture<DemoComponent>;
  let assistant: AssistantService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DemoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DemoComponent);
    assistant = TestBed.inject(AssistantService);
    fixture.detectChanges();
  });

  it('shows an empty-state hint before playing', () => {
    expect(fixture.nativeElement.querySelector('.hint')).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain('Reproducir demo');
  });

  it('renders chat bubbles and calendar events after showAll', () => {
    fixture.componentInstance.showAll();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('.bubble').length).toBe(6);
    expect(fixture.nativeElement.querySelectorAll('.event:not(.event--ghost):not(.event--ok)').length)
      .toBe(2);
    expect(fixture.nativeElement.textContent).toContain('citas creadas sin trabajo manual');
  });

  it('disables the play button while the demo is running', () => {
    assistant.running.set(true);
    fixture.detectChanges();
    const btn: HTMLButtonElement = fixture.nativeElement.querySelector('.btn--primary');
    expect(btn.disabled).toBe(true);
  });
});
