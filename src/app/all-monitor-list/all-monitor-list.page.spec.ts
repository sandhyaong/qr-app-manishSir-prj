import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AllMonitorListPage } from './all-monitor-list.page';

describe('AllMonitorListPage', () => {
  let component: AllMonitorListPage;
  let fixture: ComponentFixture<AllMonitorListPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(AllMonitorListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
