import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoanAdd } from './loan-add';

describe('LoanAdd', () => {
  let component: LoanAdd;
  let fixture: ComponentFixture<LoanAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoanAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoanAdd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
