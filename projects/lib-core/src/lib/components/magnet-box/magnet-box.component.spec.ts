import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MagnetBoxComponent } from './magnet-box.component';

describe('MagnetBoxComponent', () => {
  let component: MagnetBoxComponent;
  let fixture: ComponentFixture<MagnetBoxComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MagnetBoxComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MagnetBoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
