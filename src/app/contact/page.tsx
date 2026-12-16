"use client";

import Link from "next/link";
import {
    ArrowLeft,
    ArrowUpRight,
    MapPin,
    Send,
} from "lucide-react";
import Image from "next/image";
import { useState, type FormEvent } from "react";

import worldMap from "@/assets/images/world-map.png"

export default function ContactPage() {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");
    const [success, setSuccess] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (loading) return;

        setLoading(true);
        setStatus("");
        setSuccess(false);

        const form = event.currentTarget;
        const formData = new FormData(form);

        const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            message: formData.get("message"),
        };

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error("Failed to send message");
            }

            setSuccess(true);
            setStatus("Your message has been sent successfully!");
            form.reset();
        } catch {
            setStatus("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="mx-auto w-full max-w-4xl px-6 py-12 sm:px-6 md:px-8 lg:px-18">
            {/* Back Navigation */}
            <Link
                href="/"
                className="mb-12 inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-heading"
            >
                <ArrowLeft size={14} />
                Back to Home
            </Link>

            {/* Page Header */}
            <div className="mb-12">
                <h1 className="font-pixel text-3xl text-heading md:text-4xl">
                    Contact
                </h1>

                <p className="mt-4 max-w-2xl font-sans text-sm leading-7 text-foreground">
                    Have a project in mind, a question, or just want to say
                    hello? Feel free to reach out. I&apos;m always open to
                    meaningful conversations and opportunities.
                </p>
            </div>

            {/* World Map */}
            <section className="mb-10">
                <div className="relative w-full">
                    <Image
                        src={worldMap}
                        alt="Dotted world map"
                        width={1240}
                        height={580}
                        className="h-auto w-full object-contain dark:invert"
                        priority
                    />
                </div>

                <div className="mt-4 flex items-center justify-center gap-2 font-mono text-xs text-muted">
                    <MapPin size={14} />
                    <span>Based in Manila, Philippines</span>
                </div>
            </section>

            {/* Contact Form */}
            <section aria-label="Contact form">
                <div className="border-t border-border pt-8">
                    <h2 className="font-sans text-base font-semibold text-heading">
                        Send me a message
                    </h2>

                    <p className="mt-3 font-sans text-sm leading-7 text-foreground">
                        Tell me a little about what you have in mind.
                        I&apos;ll get back to you as soon as I can.
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        className="mt-8 space-y-6"
                    >
                        {/* Name */}
                        <div>
                            <label
                                htmlFor="name"
                                className="mb-2 block font-mono text-xs text-heading"
                            >
                                Name *
                            </label>

                            <input
                                id="name"
                                type="text"
                                name="name"
                                placeholder="Your name"
                                required
                                maxLength={100}
                                className="w-full rounded-md border border-border bg-transparent px-4 py-3 font-sans text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-heading"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block font-mono text-xs text-heading"
                            >
                                Email *
                            </label>

                            <input
                                id="email"
                                type="email"
                                name="email"
                                placeholder="you@example.com"
                                required
                                maxLength={254}
                                className="w-full rounded-md border border-border bg-transparent px-4 py-3 font-sans text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-heading"
                            />
                        </div>

                        {/* Message */}
                        <div>
                            <label
                                htmlFor="message"
                                className="mb-2 block font-mono text-xs text-heading"
                            >
                                Message *
                            </label>

                            <textarea
                                id="message"
                                name="message"
                                rows={6}
                                placeholder="Tell me about your project or inquiry..."
                                required
                                maxLength={5000}
                                className="w-full resize-none rounded-md border border-border bg-transparent px-4 py-3 font-sans text-sm leading-7 text-foreground outline-none transition-colors placeholder:text-muted focus:border-heading"
                            />
                        </div>

                        {/* Status */}
                        {status && (
                            <p
                                role="status"
                                aria-live="polite"
                                className={`font-sans text-sm ${success
                                    ? "text-green-600"
                                    : "text-red-500"
                                    }`}
                            >
                                {status}
                            </p>
                        )}

                        {/* Submit */}
                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={loading}
                                className="inline-flex items-center gap-2 rounded-md bg-heading px-5 py-3 font-mono text-xs text-background transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <Send size={14} />
                                {loading ? "Sending..." : "Send Message"}
                            </button>
                        </div>
                    </form>
                </div>
            </section>

            {/* Connect With Me */}
            <section className="mt-14 border-t border-border pt-8">
                <h2 className="font-sans text-base font-semibold text-heading">
                    Connect with me
                </h2>

                <p className="mt-3 font-sans text-sm leading-7 text-foreground">
                    Prefer reaching out directly? You can email me or
                    connect through my professional profiles.
                </p>

                <div className="mt-6 flex flex-col sm:flex-row   gap-6">
                    {/* Email */}
                    <a
                        href="mailto:marcaltea2@gmail.com"
                        className="inline-flex items-center gap-1 font-mono text-xs text-muted transition-colors hover:text-heading"
                    >
                        <div className="flex min-w-0 items-center gap-3">
                            <span className="truncate font-mono text-xs text-muted transition-colors group-hover:text-heading">
                                marcaltea2@gmail.com
                            </span>
                        </div>

                        <ArrowUpRight
                            size={16}
                            className="shrink-0 text-muted transition-colors group-hover:text-heading"
                        />
                    </a>

                    {/* GitHub */}
                    <a
                        href="https://github.com/marcaltea2"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-muted transition-colors hover:text-heading"
                    >
                        Github
                        <ArrowUpRight size={14} />
                    </a>

                    {/* LinkedIn */}
                    <a
                        href="https://www.linkedin.com/in/marc-chino-altea/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-muted transition-colors hover:text-heading"
                    >
                        LinkedIn
                        <ArrowUpRight size={14} />
                    </a>
                </div>
            </section>
        </div>
    );
}