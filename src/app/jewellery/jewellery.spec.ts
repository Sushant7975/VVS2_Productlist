import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Jewellery } from './jewellery';

describe('Jewellery', () => {
  let component: Jewellery;
  let fixture: ComponentFixture<Jewellery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Jewellery]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Jewellery);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
