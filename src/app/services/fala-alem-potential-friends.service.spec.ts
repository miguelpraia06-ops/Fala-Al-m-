import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { FalaAlemPotentialFriendsService } from './fala-alem-potential-friends.service';

describe('FalaAlemPotentialFriendsService', () => {
  let service: FalaAlemPotentialFriendsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(FalaAlemPotentialFriendsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
