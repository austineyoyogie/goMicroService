import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResetPasswordResponse } from './reset-password-response';

describe('ResetPasswordResponse', () => {
  let component: ResetPasswordResponse;
  let fixture: ComponentFixture<ResetPasswordResponse>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResetPasswordResponse]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResetPasswordResponse);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
