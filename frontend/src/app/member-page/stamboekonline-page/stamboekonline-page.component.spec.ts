import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StamboekonlinePageComponent } from './stamboekonline-page.component';

describe('StamboekonlinePageComponent', () => {
  let component: StamboekonlinePageComponent;
  let fixture: ComponentFixture<StamboekonlinePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StamboekonlinePageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StamboekonlinePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
