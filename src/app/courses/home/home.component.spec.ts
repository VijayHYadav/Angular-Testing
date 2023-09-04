import {async, ComponentFixture, fakeAsync, flush, flushMicrotasks, TestBed, waitForAsync} from '@angular/core/testing';
import {CoursesModule} from '../courses.module';
import {DebugElement} from '@angular/core';

import {HomeComponent} from './home.component';
import {HttpClientTestingModule, HttpTestingController} from '@angular/common/http/testing';
import {CoursesService} from '../services/courses.service';
import {HttpClient} from '@angular/common/http';
import {COURSES} from '../../../../server/db-data';
import {setupCourses} from '../common/setup-test-data';
import {By} from '@angular/platform-browser';
import {of} from 'rxjs';
import {NoopAnimationsModule} from '@angular/platform-browser/animations';
import {click} from '../common/test-utils';




describe('HomeComponent', () => {

  let fixture: ComponentFixture<HomeComponent>,
    component:HomeComponent,
    el: DebugElement,
    coursesService: any;

    const beginnerCourses = setupCourses()
    .filter(course => course.category == 'BEGINNER');

    const advancedCourses = setupCourses()
    .filter(course => course.category == 'ADVANCED');

  beforeEach(async(() => {

    const coursesServiceSpy = jasmine.createSpyObj('CoursesService', ['findAllCourses'])

    TestBed.configureTestingModule({
    // imports: []
    // We are going to add a couple of imports just like before.
    // We are going to add the full coursesmodule containing all the components that our home component is
    // going to need.
    // You might choose to split this up into smaller modules depending on the application, but the idea is
    // that we define here a module that we can quickly import here in our test.
    // And alternative way is to list here all the components needed test by test.
    // If your application is already split up into several lazy loading modules, then you can import here
    // only the module that contains the component being tested.
    // Otherwise, if your application has a very large number of components, you might consider importing
    // here the components one by one.
      imports: [
          CoursesModule,
          NoopAnimationsModule
      ],

      providers: [
          {provide: CoursesService, useValue: coursesServiceSpy}
      ]

  }).compileComponents()
      .then(() => {
          fixture = TestBed.createComponent(HomeComponent);
          component = fixture.componentInstance;
          el = fixture.debugElement;
          coursesService = TestBed.inject(CoursesService);
      });


  }));

  it("should create the component", () => {

    expect(component).toBeTruthy();

  });


  it("should display only beginner courses", () => {

    coursesService.findAllCourses.and.returnValue(of(beginnerCourses));

    fixture.detectChanges();

    const tabs = el.queryAll(By.css(".mdc-tab"));

    expect(tabs.length).toBe(1, "Unexpected number of tabs found");

  });


  it("should display only advanced courses", () => {

    coursesService.findAllCourses.and.returnValue(of(advancedCourses));

    fixture.detectChanges();

    const tabs = el.queryAll(By.css(".mdc-tab"));

    expect(tabs.length).toBe(1, "Unexpected number of tabs found");


  });


  it("should display both tabs", () => {

    coursesService.findAllCourses.and.returnValue(of(setupCourses()));

    fixture.detectChanges();

    const tabs = el.queryAll(By.css(".mdc-tab"));

    expect(tabs.length).toBe(2, "Expected to find 2 tabs");

  });


  it("should display advanced courses when tab clicked", (done: DoneFn) => {

    coursesService.findAllCourses.and.returnValue(of(setupCourses()));

    fixture.detectChanges();

    const tabs = el.queryAll(By.css(".mdc-tab"));

    click(tabs[1]);

    fixture.detectChanges();
    
    setTimeout(() => {

      const cardTitles = el.queryAll(By.css('.mat-mdc-tab-body-active .mat-mdc-card-title'));

      expect(cardTitles.length).toBeGreaterThan(0, "Could not find card titles");

      expect(cardTitles[0].nativeElement.textContent).toContain("Angular Security Course");

      done();

    }, 500);


  });

  it("should display advanced courses when tab clicked flush(); - fakeAsync", fakeAsync(() => {

    coursesService.findAllCourses.and.returnValue(of(setupCourses()));

    fixture.detectChanges();

    const tabs = el.queryAll(By.css(".mdc-tab"));

    click(tabs[1]);

    fixture.detectChanges();

    flush();
    // tick(16);  not recommeded
    
    const cardTitles = el.queryAll(By.css('.mat-mdc-tab-body-active .mat-mdc-card-title'));

    expect(cardTitles.length).toBeGreaterThan(0, "Could not find card titles");

    expect(cardTitles[0].nativeElement.textContent).toContain("Angular Security Course");
    
  }));

  // waitForAsync support http and fakeAsync doesn't
  it("should display advanced courses when tab clicked flush(); waitForAsync", waitForAsync(() => {

    coursesService.findAllCourses.and.returnValue(of(setupCourses()));

    fixture.detectChanges();

    const tabs = el.queryAll(By.css(".mdc-tab"));

    click(tabs[1]);

    fixture.detectChanges();

    // So this  is the callback that the async test zone is going to call whenever
    // all the asynchronous operations that the test zone has detected inside the .code.
    // So if we would have here several calls to settimeout, promise, requestanimationframe etc.
    // when all those asynchronous operations are completed
    fixture.whenStable().then(() => {

      console.log("called whenStable()");
      
      const cardTitles = el.queryAll(By.css('.mat-mdc-tab-body-active .mat-mdc-card-title'));
  
      expect(cardTitles.length).toBeGreaterThan(0, "Could not find card titles");
  
      expect(cardTitles[0].nativeElement.textContent).toContain("Angular Security Course");
    
    });

  }));

});


