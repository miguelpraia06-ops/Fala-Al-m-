import { Component } from '@angular/core';
import { IGX_CARD_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-histrico-de-registros',
  imports: [IGX_CARD_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxIconComponent],
  templateUrl: './histrico-de-registros.component.html',
  styleUrls: ['./histrico-de-registros.component.scss']
})
export class HistricoDeRegistrosComponent {
  public listaGravacoesSelectedItem?: string;
}
