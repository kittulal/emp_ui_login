import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppEmpGrid } from './app-emp-grid';

describe('AppEmpGrid', () => {
  let component: AppEmpGrid;
  let fixture: ComponentFixture<AppEmpGrid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppEmpGrid]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppEmpGrid);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
