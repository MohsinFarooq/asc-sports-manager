import { TestBed } from '@angular/core/testing';

import { StudentuserService } from './studentuser.service';

describe('StudentuserService', () => {
  let service: StudentuserService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StudentuserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
