import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeavesManageComponent } from './leaves-manage.component';

describe('LeavesManageComponent', () => {
  let component: LeavesManageComponent;
  let fixture: ComponentFixture<LeavesManageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeavesManageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LeavesManageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
