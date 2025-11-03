
export interface Notification {
    to?: string; // < for email
    subject?: string; // for email
    body?: string; // for email & push
    phone?: string; //for sms
    message?: string; // for sms
    userId?: string; // for push
    title?: string; // for push
}

// Good
export interface EmailNotification {
    to: string;
    subject: string;
    body: string;
}

export interface SMSNotification {
    phone: string;
    message: string;
}

