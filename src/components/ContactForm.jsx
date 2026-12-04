import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function ContactForm() {
    const [data, setData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [sent, setSent] = useState(false);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState("");

    const change = (event) => {
        setData({
            ...data,
            [event.target.name]: event.target.value,
        });
    };

    const submit = async (event) => {
        event.preventDefault();
        setSending(true);
        setError("");

        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                data,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );

            setSent(true);
            setData({
                name: "",
                email: "",
                message: "",
            });

            setTimeout(() => setSent(false), 3000);
        } catch {
            setError("Message not sent. Please try again.");
        } finally {
            setSending(false);
        }
    };

    return (
        <form className="card form" onSubmit={submit}>
            <h2>Send me a message</h2>

            <input
                name="name"
                placeholder="Name"
                value={data.name}
                onChange={change}
                required
            />

            <input
                name="email"
                type="email"
                placeholder="Email"
                value={data.email}
                onChange={change}
                required
            />

            <textarea
                name="message"
                placeholder="Message"
                value={data.message}
                onChange={change}
                required
            />

            {error && <p className="form-error">{error}</p>}

            <button
                type="submit"
                className="pill dark"
                disabled={sending || sent}
            >
                {sending
                    ? "Sending..."
                    : sent
                        ? "Message sent"
                        : "Send message"}
            </button>
        </form>
    );
}
