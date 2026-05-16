import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccessoiresComponent } from './accessoires';

describe('Accessoires', () => {
  let component: AccessoiresComponent;
  let fixture: ComponentFixture<AccessoiresComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccessoiresComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccessoiresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
