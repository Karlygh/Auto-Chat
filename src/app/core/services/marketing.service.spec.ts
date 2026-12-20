import { TestBed } from '@angular/core/testing';
import { MarketingService } from './marketing.service';

describe('MarketingService', () => {
  let service: MarketingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MarketingService);
  });

  it('builds a wa.me link without text when no prefill', () => {
    expect(service.waLink()).toMatch(/^https:\/\/wa\.me\/\d+$/);
  });

  it('builds a wa.me link with url-encoded prefill message', () => {
    const link = service.waLink('Hola, quiero una demo');
    expect(link).toContain('https://wa.me/');
    expect(link).toContain('?text=Hola%2C%20quiero%20una%20demo');
  });

  it('tracks demo requests by source for funnel metrics', () => {
    service.requestDemo('hero');
    service.requestDemo('pricing:profesional');
    const leads = service.leadRequests();
    expect(leads.length).toBe(2);
    expect(leads[0].source).toBe('hero');
    expect(leads[1].source).toBe('pricing:profesional');
    expect(leads[0].at).toBeInstanceOf(Date);
  });

  it('exposes the core commercial promise', () => {
    expect(service.promise).toMatch(/responde, agenda y vende/i);
  });
});
