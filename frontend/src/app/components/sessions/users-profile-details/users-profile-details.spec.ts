import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsersProfileDetails } from './users-profile-details';

describe('UsersProfileDetails', () => {
  let component: UsersProfileDetails;
  let fixture: ComponentFixture<UsersProfileDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsersProfileDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UsersProfileDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
