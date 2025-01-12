import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilmographyListComponent } from './filmography-list.component';

describe('FilmographyListComponent', () => {
  let component: FilmographyListComponent;
  let fixture: ComponentFixture<FilmographyListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilmographyListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FilmographyListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
