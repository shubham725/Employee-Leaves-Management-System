import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmLeavesComponent } from './adm-leaves.component';

describe('AdmLeavesComponent', () => {
  let component: AdmLeavesComponent;
  let fixture: ComponentFixture<AdmLeavesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdmLeavesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdmLeavesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
