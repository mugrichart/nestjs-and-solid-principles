
import { Controller, Post, Body } from "@nestjs/common"
import { EmailsService } from "../emails/emails.service"
import { OrdersService } from "./orders.service"
import { IsNumber } from 'class-validator'

class SubmitOrderDto {
    @IsNumber()
    productId: number;
}

@Controller('/orders')
export class OrdersController {

    constructor(
        private ordersService: OrdersService,
        private emailsService: EmailsService
    ) {}

    @Post()
    async submitOrder(@Body() submitOrderDto: SubmitOrderDto) {
        const createdOrder = await this.ordersService.submitOrder({
            products: { connect: [{ productId: submitOrderDto.productId }]}
        });

        //✅ Good
        // Services should allow us to share code between modules easily and effortlessly
        // Each service method should follow SRP

        await this.emailsService.sendOrderEmail(createdOrder.orderId)

        return {
            message: 'Thanks for your order!',
            orderNumber: createdOrder.orderId
        }

    }
}