
import { Injectable, Inject } from "@nestjs/common";
import { EmailsService } from "../emails/emails.service";


@Injectable()
export class OrdersService {
    constructor(
        private emailService: EmailsService,
    ) {}

    async submitOrder(a: object) {
        // submit the order
        const createdOrder = { orderId: "the id" }

        // ❌ Bad
        // Here we are sending order mail inside the order service which should
        // Have one responsibilty (Taking care of orders)
        this.emailService.sendOrderEmail(createdOrder.orderId)

        return createdOrder
    }
}