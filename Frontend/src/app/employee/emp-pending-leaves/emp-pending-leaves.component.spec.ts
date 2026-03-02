import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpPendingLeavesComponent } from './emp-pending-leaves.component';

describe('EmpPendingLeavesComponent', () => {
  let component: EmpPendingLeavesComponent;
  let fixture: ComponentFixture<EmpPendingLeavesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmpPendingLeavesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmpPendingLeavesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
