import { TestBed } from '@angular/core/testing';

import { CustomNavService } from './custom-nav.service';

describe('CustomNavService', () => {
  let service: CustomNavService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CustomNavService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
