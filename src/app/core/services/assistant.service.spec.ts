import { TestBed } from '@angular/core/testing';
import { AssistantService } from './assistant.service';

describe('AssistantService (demo WhatsApp → Google Calendar)', () => {
  let service: AssistantService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AssistantService);
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('starts empty', () => {
    expect(service.messages()).toEqual([]);
    expect(service.events()).toEqual([]);
    expect(service.running()).toBe(false);
  });

  it('plays the full conversation step by step', () => {
    service.play();
    expect(service.running()).toBe(true);

    jest.advanceTimersByTime(300);
    expect(service.messages().length).toBe(1);
    expect(service.messages()[0].from).toBe('client');

    jest.runAllTimers();
    expect(service.messages().length).toBe(6);
    expect(service.running()).toBe(false);
  });

  it('creates calendar events once the appointment is booked', () => {
    service.play();
    jest.runAllTimers();

    const events = service.events();
    expect(events.length).toBeGreaterThan(0);
    expect(events[0].title).toContain('Limpieza');
    expect(events[0].client).toBe('Lucía Marín');
  });

  it('showAll renders everything instantly (accessible mode)', () => {
    service.showAll();
    expect(service.messages().length).toBe(6);
    expect(service.events().length).toBe(2);
    expect(service.nextSlotTime()).toContain('17:00');
  });

  it('does not double-play while running', () => {
    service.play();
    service.play(); // ignorado
    jest.runAllTimers();
    expect(service.messages().length).toBe(6);
  });

  it('reset clears state', () => {
    service.showAll();
    service.reset();
    expect(service.messages()).toEqual([]);
    expect(service.events()).toEqual([]);
  });
});
