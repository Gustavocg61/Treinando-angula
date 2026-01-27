import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserVisu } from './user-visu';

describe('UserVisu', () => {
  let component: UserVisu;
  let fixture: ComponentFixture<UserVisu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserVisu]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserVisu);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
