import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mileseey } from './mileseey';

describe('Mileseey', () => {
  let component: Mileseey;
  let fixture: ComponentFixture<Mileseey>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mileseey]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mileseey);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
