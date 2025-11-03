
export abstract class PaymentGateway {
    abstract processPayment(order: object): void
}

export class CreditCardGateway implements PaymentGateway {
    processPayment(order: object): void {
        // Process credit card payment
    }
}

export class PaypalGateway implements PaymentGateway {
    processPayment(order: object): void {
        
    }
}

export class BitcoinGateway implements PaymentGateway {
    processPayment(order: object): void {
        
    }
}

// Maybe you want to add support for a new payment Method
export class AppleGateway implements PaymentGateway {
    processPayment(order: object): void {
        
    }
}

export enum PAYMENT_METHOD {
    CREDIT_CARD = 'credit-card',
    PAYPAL = 'paypal',
    BITCOIN = 'bitcoin'
}