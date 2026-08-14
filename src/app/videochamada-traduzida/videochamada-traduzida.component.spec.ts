import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_BANNER_DIRECTIVES, IgxIconComponent, IgxBadgeComponent, IgxAvatarComponent, IgxSwitchComponent, IgxRadioComponent, IgxRadioGroupDirective, IgxButtonDirective, IGX_TOOLTIP_DIRECTIVES } from 'igniteui-angular';
import { VideochamadaTraduzidaComponent } from './videochamada-traduzida.component';

describe('VideochamadaTraduzidaComponent', () => {
  let component: VideochamadaTraduzidaComponent;
  let fixture: ComponentFixture<VideochamadaTraduzidaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideochamadaTraduzidaComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_BANNER_DIRECTIVES, IgxIconComponent, IgxBadgeComponent, IgxAvatarComponent, IgxSwitchComponent, IgxRadioComponent, IgxRadioGroupDirective, IgxButtonDirective, IGX_TOOLTIP_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VideochamadaTraduzidaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
