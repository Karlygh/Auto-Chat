import { TestBed } from '@angular/core/testing';
import { ContentService } from './content.service';

describe('ContentService (copy comercial)', () => {
  let content: ContentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    content = TestBed.inject(ContentService);
  });

  it('has a hero with title, subtitle and two CTAs', () => {
    expect(content.hero.title).toContain('WhatsApp');
    expect(content.hero.subtitle.length).toBeGreaterThan(40);
    expect(content.hero.primaryCta).toBeTruthy();
    expect(content.hero.secondaryCta).toBeTruthy();
  });

  it('lists at least 5 business pains', () => {
    expect(content.problems.length).toBeGreaterThanOrEqual(5);
  });

  it('explains "how it works" in 6 simple steps, ordered', () => {
    expect(content.steps.map((s) => s.order)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('offers two pricing boxes (initial payment + subscription) with one highlighted', () => {
    expect(content.plans.length).toBe(2);
    expect(content.plans.filter((p) => p.highlighted).length).toBe(1);
    expect(content.plans.map((p) => p.id)).toEqual(['inicial', 'suscripcion']);
    for (const plan of content.plans) {
      expect(plan.features.length).toBe(5);
    }
  });

  it('includes Google Calendar + PC visibility in features', () => {
    const joined = content.features.join(' ').toLowerCase();
    expect(joined).toContain('google calendar');
    expect(joined).toContain('ordenador');
  });

  it('answers objections in FAQs (privacy, non-technical, human handoff)', () => {
    const questions = content.faqs.map((f) => f.question).join(' ');
    expect(questions).toMatch(/conocimientos técnicos/i);
    expect(questions).toMatch(/privacidad/i);
    expect(questions).toMatch(/persona real/i);
  });

  it('marks demo testimonials as examples (no fake social proof)', () => {
    for (const t of content.testimonials) {
      expect(t.author.toLowerCase()).toContain('demo');
    }
  });
});
