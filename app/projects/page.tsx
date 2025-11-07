import ProjectCard from "@/components/ProjectCard"

const projects = [
  {
    title: "Virtual Mouse using Hand Gestures",
    description: "Control your computer cursor with hand gestures using AI-powered computer vision technology. Features real-time hand tracking and gesture recognition.",
    tech: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI"],
    image: "/projects/virtual-mouse.jpg",
    github: "https://github.com/SivaPrakash-Hex/Virtual-Mouse",
    demo: "https://youtu.be/watch?v=xyz"
  },
  {
    title: "Crypto Market Tracker",
    description: "Real-time cryptocurrency tracking application with price alerts, portfolio management, and market analysis tools.",
    tech: ["React", "CoinGecko API", "TailwindCSS", "Chart.js"],
    image: "/projects/crypto-tracker.jpg",
    github: "https://github.com/SivaPrakash-Hex/crypto-tracker",
    demo: "https://crypto-tracker-demo.vercel.app"
  },
  {
    title: "Salon Management System",
    description: "Complete salon management solution with billing, inventory tracking, appointment scheduling, and customer management.",
    tech: ["Electron", "React", "SQLite", "TailwindCSS"],
    image: "/projects/salon-billing.jpg",
    github: "https://github.com/SivaPrakash-Hex/salon-management",
    demo: "https://salon-management-demo.vercel.app"
  },
  {
    title: "AI-Powered Portfolio",
    description: "This portfolio website featuring interactive AI assistant, dynamic animations, and seamless user experience.",
    tech: ["Next.js", "TypeScript", "Framer Motion", "TailwindCSS"],
    image: "/projects/ai-portfolio.jpg",
    github: "https://github.com/SivaPrakash-Hex/Portfolio",
    demo: "https://sivaprakash-portfolio.vercel.app"
  },
]

export default function ProjectsPage() {
  return (
    <div className="section">
      <h2 className="text-gradient mb-8 text-3xl font-bold md:text-4xl">Projects</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map(p => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </div>
  )
}
