import { Injectable } from "@nestjs/common";

@Injectable()
export class PaymentService {
    // ❌ Bad
    // Everytime we add a new payment method we need to modify this code
    public badProcessPayment(order: object, paymentMethod: string): void {
        if (paymentMethod == "credit-card") {
            // Process credit card payment
        } else if (paymentMethod == "paypal") {
            //Process paypal payment
        } else {
            // Handle any other payment method
        }
    }
}