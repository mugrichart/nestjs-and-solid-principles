import { Injectable } from "@nestjs/common";
import { PaypalGateway, PAYMENT_METHOD, PaymentGateway } from "./payment.gateway";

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

    // ✅ Good
    private paymentGateways: Record<string, PaymentGateway> = {};

    public registerPaymentGateway(paymentMethod: PAYMENT_METHOD, gateway: PaymentGateway) {
        this.paymentGateways[paymentMethod] = gateway;
    }

    public async processPayment(order: object, paymentMethod: PAYMENT_METHOD) {
        const gateway = this.paymentGateways[paymentMethod]
        if (gateway) {
            await gateway.processPayment(order);
        } else {
            throw new Error('Unsupported payment method')
        }
    }
}