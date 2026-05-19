import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Votantes } from './votantes';

describe('Votantes', () => {
  let component: Votantes;
  let fixture: ComponentFixture<Votantes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Votantes],
    }).compileComponents();

    fixture = TestBed.createComponent(Votantes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
