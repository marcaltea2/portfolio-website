import Image from "next/image";
import profilePicture from "@/assets/images/profile-picture.png";
import { Code2, Monitor, Rocket, Lightbulb, ArrowUpRight } from "lucide-react";
import { socialLinks } from "@/data/SocialLinks";
import Highlight from "@/components/ui/Highlights";

export default function Hero() {
    return (
        <section
            id="hero"
            className="mx-auto w-full max-w-5xl py-14 lg:py-20"
        >
            <div className="flex flex-col items-start gap-8 sm:flex-row">

                {/* Profile Picture */}
                <div className="mx-auto w-full max-w-80 shrink-0 md:mx-0">
                    <Image
                        src={profilePicture}
                        alt="Portrait of Chino Altea"
                        priority
                        className="h-auto w-full object-contain"
                    />
                </div>

                {/* Hero Content */}
                <div className="flex min-w-0 flex-1 flex-col gap-5">

                    {/* Name */}
                    <div>
                        <h1 className="font-pixel text-4xl tracking-tight text-heading">
                            Chino Altea
                        </h1>
                    </div>

                    {/* Introduction */}
                    <div className="max-w-3xl space-y-5 font-sans text-sm leading-[2.2] text-muted">
                        <p>
                            I&apos;m a{" "}
                            <Highlight icon={<Code2 size={18} />}>
                                full-stack
                            </Highlight>{" "}
                            engineer. I  build modern{" "}
                            <Highlight icon={<Monitor size={18} />}>
                                web apps
                            </Highlight>
                            , working across the frontend and backend to bring ideas to life.
                        </p>

                        <p>
                            These days, I&apos;m exploring{" "}
                            <Highlight icon={<Rocket size={18} />}>
                                modern technologies
                            </Highlight>{" "}
                            and building real-world projects. I enjoy turning{" "}
                            <Highlight icon={<Lightbulb size={18} />}>
                                complex problems
                            </Highlight>{" "}
                            into simple, useful solutions.
                        </p>
                    </div>

                    {/* Social Links */}
                    <div className="flex flex-wrap items-center gap-5 pt-2">
                        {socialLinks.map((link) => {
                            const Icon = link.icon;
                            const isExternal = link.href.startsWith("http");
                            const isDownload = link.label === "Resume";

                            return (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    target={isExternal ? "_blank" : undefined}
                                    rel={isExternal ? "noopener noreferrer" : undefined}
                                    download={isDownload ? true : undefined}
                                    aria-label={link.label}
                                    className="group flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-foreground"
                                >
                                    <Icon size={17} strokeWidth={1.7} />

                                    <span>{isDownload ? "Download CV" : link.label}</span>

                                    {isExternal && (
                                        <ArrowUpRight
                                            size={13}
                                            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                        />
                                    )}
                                </a>
                            );
                        })}
                    </div>

                </div>
            </div>
        </section>
    );
}