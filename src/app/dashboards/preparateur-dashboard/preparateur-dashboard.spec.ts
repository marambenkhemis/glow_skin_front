import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreparateurDashboard } from './preparateur-dashboard';

describe('PreparateurDashboard', () => {
  let component: PreparateurDashboard;
  let fixture: ComponentFixture<PreparateurDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreparateurDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreparateurDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
