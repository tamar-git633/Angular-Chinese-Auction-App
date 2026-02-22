import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminLottery } from './admin-lottery';

describe('AdminLottery', () => {
  let component: AdminLottery;
  let fixture: ComponentFixture<AdminLottery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminLottery]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminLottery);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
