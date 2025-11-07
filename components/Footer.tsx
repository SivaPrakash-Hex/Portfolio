import { FaGithub, FaLinkedin } from "react-icons/fa"
import { MdEmail } from "react-icons/md"

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-white/10 py-8 text-center text-white/70">
      <div className="mb-3 flex items-center justify-center gap-4">
        <a href="https://github.com/" target="_blank" rel="noreferrer" className="hover:text-white transition"><FaGithub size={20} /></a>
        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="hover:text-white transition"><FaLinkedin size={20} /></a>
        <a href="mailto:shiva@example.com" className="hover:text-white transition"><MdEmail size={20} /></a>
      </div>
      <p className="text-xs">© {new Date().getFullYear()} Shiva. All rights reserved.</p>
    </footer>
  )
}
