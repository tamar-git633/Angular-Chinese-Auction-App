import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewPresents } from './view-presents';

describe('ViewPresents', () => {
  let component: ViewPresents;
  let fixture: ComponentFixture<ViewPresents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewPresents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewPresents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
