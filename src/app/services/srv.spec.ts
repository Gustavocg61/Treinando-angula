import { TestBed } from '@angular/core/testing';

import { Srv } from './srv';

describe('Srv', () => {
  let service: Srv;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Srv);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
