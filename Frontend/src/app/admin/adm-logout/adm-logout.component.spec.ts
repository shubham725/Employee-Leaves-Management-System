import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmLogoutComponent } from './adm-logout.component';

describe('AdmLogoutComponent', () => {
  let component: AdmLogoutComponent;
  let fixture: ComponentFixture<AdmLogoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdmLogoutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdmLogoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
