import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsersProfileViews } from './users-profile-views';

describe('UsersProfileViews', () => {
  let component: UsersProfileViews;
  let fixture: ComponentFixture<UsersProfileViews>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsersProfileViews]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UsersProfileViews);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
