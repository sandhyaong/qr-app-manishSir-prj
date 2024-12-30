import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ViewMap2Page } from './view-map2.page';

describe('ViewMap2Page', () => {
  let component: ViewMap2Page;
  let fixture: ComponentFixture<ViewMap2Page>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ViewMap2Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
