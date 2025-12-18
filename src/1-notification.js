// Problem 1: Inheritance and Polymorphism - Notification System
// Implement your Notification, EmailNotification, and PushNotification classes below

class Notification {
    constructor(recipient, message) {
        this.recipient = recipient;
        this.message = message;
        this.timestamp = new Date();
    }

    send() {
        return `Sending notification to ${this.recipient}: ${this.message}`;
    }

    getFormattedTimestamp() {
        return this.timestamp.toLocaleString();
    }
}

class EmailNotification extends Notification {
    constructor(recipient, message, subject) {
        super(recipient, message);
        this.subject = subject;
    }

    send() {
        //return `Sending email to ${this.recipient} with subject 'Welcome': ${this.message}`
        return `Sending email to ${this.recipient} with subject '${this.subject}': ${this.message}`;
    }
}

class PushNotification extends Notification {
    constructor(recipient, message, appName, badge) {
        super(recipient, message)
        this.appName = appName;
        this.badge = badge;
    }

    send() {
        return `Sending push from ${this.appName} to ${this.recipient}: ${this.message} (Badge: ${this.badge})`;
    }
}

const test = () => {
    const email = new EmailNotification("user@example.com", "Welcome to our platform!", "Welcome");
    const push = new PushNotification("device_token", "New message received", "ChatApp", 3);

    const notifications = [email, push];

    // Polymorphism: same method call, different behavior
    notifications.forEach(notification => {
        console.log(notification.send());
    });
}

module.exports = { Notification, EmailNotification, PushNotification };
