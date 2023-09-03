import {fakeAsync, flush, flushMicrotasks, tick} from '@angular/core/testing';
import {of} from 'rxjs';
import {delay} from 'rxjs/operators';

fdescribe('Async Testing Examples', () => {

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
