import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_CARD_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { PotentialFriendsType } from '../models/fala-alem-potential-friends/potential-friends-type';
import { FalaAlemPotentialFriendsService } from '../services/fala-alem-potential-friends.service';

@Component({
  selector: 'app-sugestes-e-amigos',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxIconComponent, IgxButtonDirective, FormsModule],
  templateUrl: './sugestes-e-amigos.component.html',
  styleUrls: ['./sugestes-e-amigos.component.scss']
})
export class SugestesEAmigosComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public value?: string;
  public falaAlemPotentialFriendsPotentialFriends: PotentialFriendsType[] = [];

  constructor(
    public falaAlemPotentialFriendsService: FalaAlemPotentialFriendsService,
  ) {}


  ngOnInit() {
    this.falaAlemPotentialFriendsService.getPotentialFriends().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.falaAlemPotentialFriendsPotentialFriends = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
