import { TestBed } from '@angular/core/testing';

import { Cubes } from './cubes';

describe('Cubes', () => {
  let service: Cubes;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Cubes);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
