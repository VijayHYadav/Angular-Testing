import { CalculatorService } from "./calculator.service";
import { LoggerService } from "./logger.service";


describe('CalculatorService', () => {

    it('should add two numbers', () => {
        const calculator = new CalculatorService(new LoggerService());
        const result = calculator.add(2, 2);

        expect(result).toBe(4);
    });


    it('should substract two numbers', () => {
        const calculator = new CalculatorService(new LoggerService());
        const result = calculator.subtract(2, 2);

        expect(result).toBe(0, "unexpected substraction result");
    });
    
});

// JasmynSpy
// but also we want to make sure that the logger service is only called once
// Whenever we call these operations. Let's imagine that the logger service 
// consumes expensive resources that should not be overused.
// So we want to make sure that it only gets called once per operation in order to test for that.
// In our tests, we are going to be introducing the concept of a Jasmyn spy.