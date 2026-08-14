import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_BANNER_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-cadastro-de-conta',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_BANNER_DIRECTIVES, IgxIconComponent, IgxButtonDirective, FormsModule],
  templateUrl: './cadastro-de-conta.component.html',
  styleUrls: ['./cadastro-de-conta.component.scss']
})
export class CadastroDeContaComponent {
  public value?: string;
  public value1?: string;
  public value2 = 0;


  public stringToNumber(value: string): number {
    return parseFloat(value);
  }
}
