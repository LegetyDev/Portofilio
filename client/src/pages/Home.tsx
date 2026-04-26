import { Button } from "@/components/ui/button";
import { Mail, MessageCircle, ExternalLink } from "lucide-react";
import { useState } from "react";

/**
 * Design Philosophy: Minimal Tech-Forward
 * - Deep dark backgrounds with neon accents (pink #ff00ff, cyan #00d4ff, green #00ff41)
 * - Monospace fonts for headings, clean sans-serif for body
 * - Glassmorphism cards with subtle blur effects
 * - Smooth fade-in and fade-up animations on scroll
 * - Video and image content as primary visual focus
 */

export default function Home() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: "Imu VFX System",
      description:
        "Advanced visual effects system inspired by One Piece's Imu power. Features particle systems, neon glow effects, and dynamic animations.",
      image: "/manus-storage/pasted_file_wlTi4V_image_5381db3b.png",
      tags: ["VFX", "Particles", "Client-Side"],
    },
    {
      id: 2,
      title: "Military Base Experience",
      description:
        "Immersive military-themed Roblox experience with detailed environment design and interactive mechanics.",
      image: "/manus-storage/pasted_file_6pdz82_image_7f184f35.png",
      tags: ["Building", "Design", "Gameplay"],
    },
  ];

  const videos = [
    {
      id: 1,
      title: "Omnitrix System",
      description: "Advanced visual effects system demonstration",
      video: "/manus-storage/Roblox-2026-04-26T18_03_52.207Z_893ca251.mp4",
    },
    {
      id: 2,
      title: "Omnitrix System",
      description: "Omnitrix system showcase and mechanics",
      video: "/manus-storage/Roblox-2026-04-26T18_04_40.245Z_84d1c2d2.mp4",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 backdrop-blur-md bg-background/80">
        <div className="container py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold monospace">@Legety</div>
          </div>
          <nav className="hidden md:flex gap-8">
            <a
              href="#about"
              className="text-sm hover:text-primary transition-colors"
            >
              About
            </a>
            <a
              href="#projects"
              className="text-sm hover:text-primary transition-colors"
            >
              Projects
            </a>
            <a
              href="#videos"
              className="text-sm hover:text-primary transition-colors"
            >
              Videos
            </a>
            <a
              href="#services"
              className="text-sm hover:text-primary transition-colors"
            >
              Services
            </a>
            <a
              href="#contact"
              className="text-sm hover:text-primary transition-colors"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663601696653/C9i32iCDGwJdGucmmmE9WQ/hero-banner-eXeZ8Mb7uR2vDGZ8KxFUDo.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />

        <div className="container relative py-32 md:py-48 flex flex-col justify-center items-center text-center fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 monospace">
            <span className="neon-pink">Legety's</span> Portfolio
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
            Specialized in scripting and graphic design. Creating immersive
            experiences with technical excellence and visual impact.
          </p>
          <div className="flex gap-4 flex-wrap justify-center">
            <Button
              variant="default"
              className="bg-primary hover:bg-primary/90 text-black"
            >
              View My Work
            </Button>
            <Button
              variant="outline"
              className="border-primary/50 hover:border-primary"
            >
              Get in Touch
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 border-t border-border/50">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="fade-up">
              <div className="neon-line mb-6 w-12" />
              <h2 className="text-4xl font-bold mb-6">About Me</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                I'm Aras, a passionate Roblox developer focused on creating
                high-quality, visually stunning experiences. My expertise lies
                in scripting and graphic design, combining technical excellence
                with creative visual solutions.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                With a deep understanding of Roblox's architecture and design
                principles, I build systems that are not only visually
                impressive but also optimized for performance and user
                experience.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-primary">→</span>
                  <span>Client-Side Scripting & Optimization</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-primary">→</span>
                  <span>Visual Effects & Lighting</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-primary">→</span>
                  <span>VFX & Particle Systems</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-primary">→</span>
                  <span>Game Mechanics & Systems Architecture</span>
                </div>
              </div>
            </div>
            <div className="fade-up" style={{ animationDelay: "0.2s" }}>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663601696653/C9i32iCDGwJdGucmmmE9WQ/code-accent-FR2NEqS5T5mkmBQSYjuAWk.webp"
                alt="Code visualization"
                className="rounded-lg glass"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 border-t border-border/50">
        <div className="container">
          <div className="mb-16">
            <div className="neon-line mb-6 w-12" />
            <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-muted-foreground">
              A selection of my recent work showcasing various aspects of Roblox
              development.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="fade-up glass-hover rounded-lg overflow-hidden group cursor-pointer"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Image Container */}
                <div className="relative overflow-hidden h-64 bg-card">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 monospace">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 bg-primary/10 text-primary rounded border border-primary/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section id="videos" className="py-24 border-t border-border/50">
        <div className="container">
          <div className="mb-16">
            <div className="neon-line mb-6 w-12" />
            <h2 className="text-4xl font-bold mb-4">Video Showcase</h2>
            <p className="text-muted-foreground">
              Watch my work in action. Detailed demonstrations of gameplay,
              effects, and mechanics.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {videos.map((video, index) => (
              <div
                key={video.id}
                className="fade-up glass rounded-lg overflow-hidden"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="relative overflow-hidden bg-card">
                  <video
                    src={video.video}
                    controls
                    className="w-full h-auto"
                    style={{ maxHeight: "400px" }}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 monospace">
                    {video.title}
                  </h3>
                  <p className="text-muted-foreground">{video.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 border-t border-border/50">
        <div className="container">
          <div className="mb-16">
            <div className="neon-line mb-6 w-12" />
            <h2 className="text-4xl font-bold mb-4">Services & Pricing</h2>
            <p className="text-muted-foreground">
              Custom development solutions tailored to your project needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Scripting",
                price: "Custom",
                items: [
                  "Client-Side Systems",
                  "Game Mechanics",
                  "Optimization",
                  "Custom Scripts",
                ],
              },
              {
                title: "Visual Effects & Lighting",
                price: "Custom",
                items: [
                  "Advanced VFX",
                  "Lighting Design",
                  "Particle Systems",
                  "Visual Polish",
                ],
              },
              {
                title: "Full Experience",
                price: "Negotiable",
                items: [
                  "Complete Development",
                  "Scripting + Design",
                  "Optimization",
                  "Support & Updates",
                ],
              },
            ].map((service, index) => (
              <div
                key={service.title}
                className="glass rounded-lg p-6 fade-up border border-primary/20"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <h3 className="text-xl font-bold mb-2 monospace text-primary">
                  {service.title}
                </h3>
                <p className="text-2xl font-bold mb-6 neon-pink">
                  {service.price}
                </p>
                <ul className="space-y-3">
                  {service.items.map((item) => (
                    <li key={item} className="text-muted-foreground flex gap-2">
                      <span className="text-primary">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 glass rounded-lg text-center">
            <h3 className="text-2xl font-bold mb-3">Payment Options</h3>
            <div className="flex flex-wrap justify-center gap-6">
              <div className="flex flex-col items-center">
                <span className="text-lg font-semibold mb-2">Robux</span>
                <p className="text-muted-foreground text-sm">In-game currency</p>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-lg font-semibold mb-2">Gift Card</span>
                <p className="text-muted-foreground text-sm">Roblox Gift Card</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 border-t border-border/50">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center fade-up">
            <div className="neon-line mb-6 w-12 mx-auto" />
            <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-muted-foreground mb-12">
              Have a project in mind? Let's collaborate and create something
              amazing together.
            </p>

            <div className="space-y-4 mb-12">
              <div className="flex items-center justify-center gap-3 text-lg">
                <Mail size={20} className="text-primary" />
                <span>aptrodomain@gmail.com</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-lg">
                <MessageCircle size={20} className="text-primary" />
                <span>Discord: Legety</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-lg">
                <ExternalLink size={20} className="text-primary" />
                <a
                  href="https://www.roblox.com/users/3991724047/profile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors underline"
                >
                  Roblox Profile
                </a>
              </div>
            </div>

            <div className="mt-12 pt-12 border-t border-border/50">
              <p className="text-sm text-muted-foreground">
                © 2026 Aras. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
