Jasmine: Jasmine is a behavior driven javascript testing framework. so with jasmine, we have everthing that we need for testing our code.
We have a way of both creating our .tests and also we can run them we can produce test reports.
In Jasmin, out tests are know as specifications or specs, and they are grouped in test suites.

utility methods
- pending();
- fail();

commands
>> npm run test
>> ng test --no-watch

// disable test
// xdescribe('CalculatorService', () => {
// focus test
// fdescribe('CalculatorService', () => {

// disable it
// xit('should substract two numbers', () => {
// focus test
// fit('should substract two numbers', () => {

fakeAsync: it helps to not write expect nested callback.

flush: by using the flush we are making sure that all of  these timeouts are executed before.