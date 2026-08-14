import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_BANNER_DIRECTIVES, IGX_TOOLTIP_DIRECTIVES, IgxAvatarComponent, IgxBadgeComponent, IgxButtonDirective, IgxIconComponent, IgxRadioComponent, IgxRadioGroupDirective, IgxSwitchComponent } from 'igniteui-angular';

@Component({
  selector: 'app-videochamada-traduzida',
  imports: [IGX_TOOLTIP_DIRECTIVES, IGX_BANNER_DIRECTIVES, IgxRadioGroupDirective, IgxIconComponent, IgxBadgeComponent, IgxAvatarComponent, IgxSwitchComponent, IgxRadioComponent, IgxButtonDirective, FormsModule],
  templateUrl: './videochamada-traduzida.component.html',
  styleUrls: ['./videochamada-traduzida.component.scss']
})
export class VideochamadaTraduzidaComponent {
  public checked = true;
  public value = '1';
}
