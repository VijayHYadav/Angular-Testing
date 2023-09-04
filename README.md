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

//IMP
//Promise runs first then setTimeout.

// even though these are two different types of asynchronous operations, promises
// and set timeout, they are two different types of asynchronous operations.
// So a promise is considered a micro task.
// This is in contrast with set timeout, which is considered either a macro task or simply a task.
// So the difference between both is that macro tasks, let's call them like that.
// Like said, timeout set interval Ajax calls, mouse clicks and several other browser operations.
// All those asynchronous operations will get added to the event loop.
// And between each of these macro tasks, the browser rendering engine is going to get a chance to update
// the screen.
// And this is like the case of micro tasks, such as, for example, promises.
// So promises are added to their own separate queue, which is different than the queue where tasks such
// as, for example, say a timeout or set interval are added.
// So these are two separate queue in the JavaScript runtime for asynchronous tasks, the micro task.
// queue and the task.

Example for fakeAsync
![](2023-09-04-11-56-17.png)