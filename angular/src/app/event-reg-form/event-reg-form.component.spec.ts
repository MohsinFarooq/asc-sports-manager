import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventRegFormComponent } from './event-reg-form.component';

describe('EventRegFormComponent', () => {
  let component: EventRegFormComponent;
  let fixture: ComponentFixture<EventRegFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EventRegFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EventRegFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
