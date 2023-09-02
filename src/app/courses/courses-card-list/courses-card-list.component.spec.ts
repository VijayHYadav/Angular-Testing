import {async, ComponentFixture, TestBed} from '@angular/core/testing';
import {CoursesCardListComponent} from './courses-card-list.component';
import {CoursesModule} from '../courses.module';
import {COURSES} from '../../../../server/db-data';
import {DebugElement} from '@angular/core';
import {By} from '@angular/platform-browser';
import {sortCoursesBySeqNo} from '../home/sort-course-by-seq';
import {Course} from '../model/course';
import {setupCourses} from '../common/setup-test-data';




describe('CoursesCardListComponent', () => {

  // component instance that is unique to each test.
  let component: CoursesCardListComponent;

  // So inside the beforeEach() block, we are going to be creating a brand new component that is going to
  // be used by one specification and one specification only.
  // In order to create an instance of a component, we are going to need a component fixture.
  // So the component fixture is a test utility type that is going to help us to do some common test operations,
  // such as, for example, obtaining an instance of the component, debugging the component, etc. The
  // component fixture type takes here a generic parameter type that is going to be the type of the component
  // itself.
  let fixture: ComponentFixture<CoursesCardListComponent>;
  
  // Helps to query element.
  let el: DebugElement;

  // async:  it makes beforeEach async, async is not similar to async await.
  beforeEach(async(() => {
    TestBed.configureTestingModule({
        imports: [CoursesModule] // very easy way to configure testbed. In order for this to work,it's important that the coursesmodule to  only import commonmoudle
    })
    .compileComponents()
    .then(() => {

        // saving the fixture 
        fixture = TestBed.createComponent(CoursesCardListComponent);
        component = fixture.componentInstance;
        el = fixture.debugElement;

    });

}));

  it("should create the component", () => {

   expect(component).toBeTruthy();

  });


  it("should display the course list", () => {

    component.courses = setupCourses();

    // IMP This triggers the change detections.
    fixture.detectChanges();

    // helps in debugging.
    // console.log(el.nativeElement.outerHTML)

    const cards = el.queryAll(By.css(".course-card"));

    expect(cards).toBeTruthy("Could not find cards");
    expect(cards.length).toBe(12, "Unexpected number of courses");

  });


  it("should display the first course", () => {

    component.courses = setupCourses();

    fixture.detectChanges();

    const course = component.courses[0];

    const card = el.query(By.css(".course-card:first-child")),
            title = card.query(By.css("mat-card-title")),
            image = card.query(By.css("img"));

    expect(card).toBeTruthy("Could not find course card");

    expect(title.nativeElement.textContent).toBe(course.titles.description);

    expect(image.nativeElement.src).toBe(course.iconUrl);

  });


});


// .compileComponents() :
// So this is going to get us back a promise that is going to get resolved whenever the completion process
// is finished.
// You might think that calling compiler components ensures that all the components are immediately compiled
// synchronously, but that is actually not the case.
// The compilation of angular components is an asynchronous process that in certain cases might even trigger
// external HTTP requests to fetch HTML templates, stylesheets, etc..
// So the only safe way to execute some code after the compilation has finished is to use these then block
// and wait for the promise to resolve.
// Now, inside these then block, we are going to do the set up of our test.
// As usual, we are going to be defining here a series of variables that we will use throughout the test.