import { FileText, ArrowUpRight } from "lucide-react";
import { profile } from "../config/profile";

export default function ResumeButton() {
  if (!profile.resumeUrl) return null;

  return (
    <a 
      href={profile.resumeUrl} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="resume-floating-btn"
      aria-label="View Resume"
    >
      <FileText size={16} />
      <span>RESUME</span>
      <ArrowUpRight size={14} />
    </a>
  );
}
