import dotenv from "dotenv"
import {MailtrapClient} from "mailtrap";

dotenv.config()

const TOKEN = process.env.MAILTRAP_TOKEN;

export const client = new MailtrapClient({
  token: TOKEN,
});

export const sender = {
  email: "hello@demomailtrap.co",
  name: "Jules Wilfried Company",
};


