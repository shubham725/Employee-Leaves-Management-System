import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AprovedLeavesComponent } from './aproved-leaves.component';

describe('AprovedLeavesComponent', () => {
  let component: AprovedLeavesComponent;
  let fixture: ComponentFixture<AprovedLeavesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AprovedLeavesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AprovedLeavesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
