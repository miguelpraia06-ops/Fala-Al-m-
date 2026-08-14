import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { PotentialFriendsType } from '../models/fala-alem-potential-friends/potential-friends-type';
import { FalaAlemPotentialFriends } from '../static-data/fala-alem-potential-friends';

@Injectable({
  providedIn: 'root'
})
export class FalaAlemPotentialFriendsService {
  public getPotentialFriends(): Observable<PotentialFriendsType[]> {
    return of(FalaAlemPotentialFriends['PotentialFriendsType']);
  }
}
