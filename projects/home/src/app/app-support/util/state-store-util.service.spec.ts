import { TestBed } from '@angular/core/testing';

import { StateStoreUtilService } from './state-store-util.service';

describe('StateStoreUtilService', () => {
  let service: StateStoreUtilService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StateStoreUtilService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
