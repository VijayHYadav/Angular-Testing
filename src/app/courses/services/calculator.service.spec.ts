import { CalculatorService } from "./calculator.service";
import { LoggerService } from "./logger.service";
import { TestBed } from '@angular/core/testing';


describe('CalculatorService', () => {

    let calculator: CalculatorService;
    let loggerSpy: any;
    
    beforeEach(() => {
        console.log("Calling BeforeEach");

        loggerSpy = jasmine.createSpyObj("LoggerService", ["log"]); 
       
        // if the method return the some sort of value, we could define it here.
        // logger.log.and.returnValue(value);

        TestBed.configureTestingModule({
            providers:[
                CalculatorService,
                { provide: LoggerService, useValue: loggerSpy }
            ]
        });

        calculator = TestBed.get(CalculatorService);
        
    });

    it('should add two numbers', () => {

        console.log("Calling Add");

        const result = calculator.add(2, 2);

        expect(result).toBe(4);

        expect(loggerSpy.log).toHaveBeenCalledTimes(1);
    });

    // disable it
    // xit('should substract two numbers', () => {
    it('should substract two numbers', () => {
        console.log("Calling Sub");

        const result = calculator.subtract(2, 2);

        expect(result).toBe(0, "unexpected substraction result");
        
        expect(loggerSpy.log).toHaveBeenCalledTimes(1);
    });
    
});

// JasmynSpy
// but also we want to make sure that the logger service is only called once
// Whenever we call these operations. Let's imagine that the logger service 
// consumes expensive resources that should not be overused.
// So we want to make sure that it only gets called once per operation in order to test for that.
// In our tests, we are going to be introducing the concept of a Jasmyn spy.