import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function ContactForm() {
    const [data, setData] = useState({ name: "", email: "", message: "" });
    const [sent, setSent] = useState(false);
    const change = (e) => setData({ ...data, [e.target.name]: e.target.value });

    const submit = (e) => {
        e.preventDefault();
        emailjs.send("service_py3gnra", "template_o6ms1ig", data, "wNzUaeVWFQCmilBBa").then(
            () => {
                setSent(true);
                setTimeout(() => setSent(false), 3000);
                setData({ name: "", email: "", message: "" });
            },
            () => alert("Message not sent. Check your connection and try again.")
        );
    };

    return (
        <form className="card form" onSubmit={submit}>
            <h2>Send me a message</h2>
            <input name="name" placeholder="Name" value={data.name} onChange={change} required />
            <input name="email" type="email" placeholder="Email" value={data.email} onChange={change} required />
            <textarea name="message" placeholder="Message" value={data.message} onChange={change} required />
            <button type="submit" className="pill dark" disabled={sent}>
                {sent ? "Message sent" : "Send message"}
            </button>
        </form>
    );
}