import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_SELECT_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxButtonDirective } from 'igniteui-angular';
import { SugestesEAmigosComponent } from './sugestes-e-amigos.component';

describe('SugestesEAmigosComponent', () => {
  let component: SugestesEAmigosComponent;
  let fixture: ComponentFixture<SugestesEAmigosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SugestesEAmigosComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, HttpClientTestingModule, IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_SELECT_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxButtonDirective]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SugestesEAmigosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
