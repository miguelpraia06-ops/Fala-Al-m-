import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_CARD_DIRECTIVES, IgxAvatarComponent, IgxIconComponent, IGX_LIST_DIRECTIVES } from 'igniteui-angular';
import { HistricoDeRegistrosComponent } from './histrico-de-registros.component';

describe('HistricoDeRegistrosComponent', () => {
  let component: HistricoDeRegistrosComponent;
  let fixture: ComponentFixture<HistricoDeRegistrosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistricoDeRegistrosComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_CARD_DIRECTIVES, IgxAvatarComponent, IgxIconComponent, IGX_LIST_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistricoDeRegistrosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
