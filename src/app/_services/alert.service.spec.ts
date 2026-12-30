import { TestBed } from '@angular/core/testing';

import { AlertService } from './alert.service';

describe('AlertService', () => {
  let service: AlertService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AlertService);
  });

  afterEach(() => service.clear());

  it('adds and dismisses alerts', () => {
    const id = service.success('Saved');
    expect(service.alerts()).toEqual([{ id, type: 'success', message: 'Saved' }]);

    service.dismiss(id);
    expect(service.alerts()).toEqual([]);
  });

  it('auto-dismisses alerts after the configured duration', () => {
    jasmine.clock().install();
    try {
      service.add('info', 'Notice', 1000);
      expect(service.alerts().length).toBe(1);
      jasmine.clock().tick(1000);
      expect(service.alerts().length).toBe(0);
    } finally {
      jasmine.clock().uninstall();
    }
  });
});
