import { Injectable } from "@nestjs/common";
import { PricingService } from "./pricing.service";

@Injectable()
export class BadSalePricingStrategy extends PricingService {
    // You can just rely on the base implementation from PricingService
    // Without being forced to have a specific implementation for SalePricing
}

@Injectable()
// Good ✅
export class SalePricingstrategy implements PricingService {
    public calculatePrice(basePrice: number): number {
        // Logic to calculate the Sale price
        return basePrice * 0.8; // 20% discount
    }

    public fetchInternalPricing(): void {}
}