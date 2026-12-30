import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Singlepp } from './singlepp';

describe('Singlepp', () => {
  let component: Singlepp;
  let fixture: ComponentFixture<Singlepp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Singlepp],
    }).compileComponents();

    fixture = TestBed.createComponent(Singlepp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
