import ProjectCard from "@/components/ProjectCard"

const projects = [
  {
    title: "AI Integrated Portfolio",
    description: "A portfolio powered by AI to personalize content and interactions.",
    tech: ["Next.js", "TypeScript", "OpenAI", "TailwindCSS"],
    github: "https://github.com/",
    demo: "https://example.com/"
  },
  {
    title: "Travel Alarm App",
    description: "Mobile-friendly app that triggers alarms when nearing destinations.",
    tech: ["React", "Geolocation", "PWA"],
    github: "https://github.com/",
    demo: "https://example.com/"
  },
  {
    title: "Virtual Mouse using Hand Gestures",
    description: "Control the cursor using hand gesture recognition.",
    tech: ["Python", "OpenCV", "Mediapipe"],
    github: "https://github.com/",
    demo: "https://example.com/"
  },
  {
    title: "Salon Billing Software",
    description: "A desktop app to manage billing and inventory.",
    tech: ["Electron", "SQLite", "React"],
    github: "https://github.com/",
    demo: "https://example.com/"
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
