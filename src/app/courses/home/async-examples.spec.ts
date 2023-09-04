import {fakeAsync, flush, flushMicrotasks, tick} from '@angular/core/testing';
import {of} from 'rxjs';
import {delay} from 'rxjs/operators';

describe('Async Testing Examples', () => {

    it('Asynchronous test example with Jasmine done()', (done: DoneFn) => {

        let test = false;

        setTimeout(() => {

            console.log('running assertions');

            test = true;

            expect(test).toBeTruthy();

            done();

        }, 1000);

    });

    it('Asynchronous test example with Jasmine done()', fakeAsync (() => {

        let test = false;

        setTimeout(() => {

            console.log('running assertions setTimeout()');

            test = true;

        }, 1000);
        
        tick(500);
        tick(499);
        tick(1);

        expect(test).toBeTruthy();
    }));

});

it('Asynchronous test example - setTimeout()', fakeAsync(() => {

    let test = false;

    setTimeout(() => {
    });

    setTimeout(() => {

        console.log('running assertions setTimeout()');

        test = true;

    }, 1000);
    
    // flush: by using the flush we are making sure that all of  these timeouts are executed before.
    flush();

    expect(test).toBeTruthy();

}));

// it('Asynchronous test example - plain Promise()', () => {

//     let test = false;

//     console.log('Creating promise');
    
//     setTimeout(() => {
//         console.log('setTimeout() first callback triggered.');
//     });

//     setTimeout(() => {
//         console.log('setTimeout() second callback triggered.');
//     });

//     Promise.resolve().then(() => {
        
//         console.log('Promise first then() evaluated successfully');

//         return Promise.resolve();
//     })
//         .then(() => {
//             console.log('Promise second then() evaluated successfully');

//             test = true;
//         });

//     console.log('Running test assertions');

//     expect(test).toBeTruthy();

// });

it('Asynchronous test example - plain Promise() with flushMicrotasks', fakeAsync(() => {

    let test = false;

    console.log('Creating promise');
    
    Promise.resolve().then(() => {
        
        console.log('Promise first then() evaluated successfully');
        
        test = true;

        return Promise.resolve();
    })
        .then(() => {
            console.log('Promise second then() evaluated successfully');

        });

    //IMP
    flushMicrotasks();

    console.log('Running test assertions');

    expect(test).toBeTruthy();

}));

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