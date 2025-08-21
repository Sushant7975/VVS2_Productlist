import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Productlisting } from './productlisting';

describe('Productlisting', () => {
  let component: Productlisting;
  let fixture: ComponentFixture<Productlisting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Productlisting]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Productlisting);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
