import { TestBed } from '@angular/core/testing';

import { BackblazesService } from './backblazes.service';

describe('BackblazesService', () => {
  let service: BackblazesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BackblazesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
