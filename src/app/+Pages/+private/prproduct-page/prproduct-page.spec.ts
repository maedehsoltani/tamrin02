import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PRProductPage } from './prproduct-page';

describe('PRProductPage', () => {
  let component: PRProductPage;
  let fixture: ComponentFixture<PRProductPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PRProductPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PRProductPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
