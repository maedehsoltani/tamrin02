import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrivatTemplate } from './privat-template';

describe('PrivatTemplate', () => {
  let component: PrivatTemplate;
  let fixture: ComponentFixture<PrivatTemplate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrivatTemplate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrivatTemplate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
