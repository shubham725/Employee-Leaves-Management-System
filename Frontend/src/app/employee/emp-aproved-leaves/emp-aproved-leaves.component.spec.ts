import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpAprovedLeavesComponent } from './emp-aproved-leaves.component';

describe('EmpAprovedLeavesComponent', () => {
  let component: EmpAprovedLeavesComponent;
  let fixture: ComponentFixture<EmpAprovedLeavesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmpAprovedLeavesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmpAprovedLeavesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
