import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpSidemanuComponent } from './emp-sidemanu.component';

describe('EmpSidemanuComponent', () => {
  let component: EmpSidemanuComponent;
  let fixture: ComponentFixture<EmpSidemanuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmpSidemanuComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmpSidemanuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
