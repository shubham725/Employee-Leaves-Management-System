import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpRejectedLeavesComponent } from './emp-rejected-leaves.component';

describe('EmpRejectedLeavesComponent', () => {
  let component: EmpRejectedLeavesComponent;
  let fixture: ComponentFixture<EmpRejectedLeavesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmpRejectedLeavesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmpRejectedLeavesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
