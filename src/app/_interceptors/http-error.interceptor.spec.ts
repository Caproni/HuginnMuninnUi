import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { AlertService } from '../_services/alert.service';
import { httpErrorInterceptor } from './http-error.interceptor';

describe('httpErrorInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;
  let alerts: AlertService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(withInterceptors([httpErrorInterceptor])), provideHttpClientTesting()]
    });
    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
    alerts = TestBed.inject(AlertService);
  });

  afterEach(() => {
    httpMock.verify();
    alerts.clear();
  });

  it('shows an alert on HTTP errors', () => {
    http.get('/api/data').subscribe({ error: () => undefined });
    httpMock.expectOne('/api/data').flush('Error', { status: 500, statusText: 'Server Error' });

    expect(alerts.alerts().length).toBe(1);
    expect(alerts.alerts()[0].message).toContain('500');
  });

  it('shows a connection message on status 0', () => {
    http.get('/api/data').subscribe({ error: () => undefined });
    httpMock.expectOne('/api/data').error(new ProgressEvent('error'));

    expect(alerts.alerts().length).toBe(1);
    expect(alerts.alerts()[0].message).toContain('Unable to reach the server');
  });
});
