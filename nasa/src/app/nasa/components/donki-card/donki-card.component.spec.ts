import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DonkiCardComponent } from './donki-card.component';

describe('EpicCardComponent', () => {
  let component: DonkiCardComponent;
  let fixture: ComponentFixture<DonkiCardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DonkiCardComponent]
    });
    fixture = TestBed.createComponent(DonkiCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
