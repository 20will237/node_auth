
import {MailtrapClient} from "mailtrap"
import dotenv from "dotenv"

dotenv.config()

export const sendWelcomEmail = (email, name) =>{

    const TOKEN = process.env.MAILTRAP_TOKEN;

    const client = new MailtrapClient({
    token: TOKEN,
    });

    const sender = {
    email: "hello@demomailtrap.co",
    name: "Mailtrap Test",
    };
    const recipients = [
    {
        email: email,
    }
    ];

    client
    .send({
        from: sender,
        to: recipients,
        subject: "Welcome Email",
        text: `${name} Welcome to Jules Wilfried Company`,
        category: "Welcome Emails",
    })
    .then(console.log, console.error);
}