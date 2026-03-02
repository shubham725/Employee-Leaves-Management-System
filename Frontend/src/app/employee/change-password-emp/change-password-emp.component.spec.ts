import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChangePasswordEmpComponent } from './change-password-emp.component';

describe('ChangePasswordEmpComponent', () => {
  let component: ChangePasswordEmpComponent;
  let fixture: ComponentFixture<ChangePasswordEmpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChangePasswordEmpComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChangePasswordEmpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
