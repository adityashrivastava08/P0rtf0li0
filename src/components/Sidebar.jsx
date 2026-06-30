import { profile } from "../config/profile";

export default function Sidebar() {
  return (
    <div className="sidebar-socials">
      {profile.socials.github && (
        <a 
          href={profile.socials.github} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="sidebar-icon"
          aria-label="GitHub"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
          <span className="sidebar-label">GitHub</span>
        </a>
      )}
      {profile.socials.linkedin && (
        <a 
          href={profile.socials.linkedin} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="sidebar-icon"
          aria-label="LinkedIn"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          <span className="sidebar-label">LinkedIn</span>
        </a>
      )}
      {profile.socials.leetcode && (
        <a 
          href={profile.socials.leetcode} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="sidebar-icon"
          aria-label="LeetCode"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M13.483 0c-.374 0-.748.143-1.03.43L2.783 9.87c-.563.576-.563 1.51 0 2.086l7.854 7.668c.282.287.656.43 1.03.43.374 0 .748-.143 1.03-.43l2.69-2.628c.563-.576.563-1.51 0-2.086L13.342 12.87c-.563-.576-.563-1.51 0-2.086l2.062-2.016c.563-.576.563-1.51 0-2.086l-2.062-2.016a1.47 1.47 0 0 0-2.062 0L5.447 10.36a.73.73 0 0 0 0 1.043l5.833 5.71a.74.74 0 0 0 1.03 0l2.062-2.016c.282-.287.282-.756 0-1.043l-1.045-1.02c-.282-.287-.282-.756 0-1.043a.74.74 0 0 0 1.03 0l1.045 1.02c.563.576.563 1.51 0 2.086l-2.69 2.628c-.282.287-.656.43-1.03.43zm5.103 6.03c-.374 0-.748.143-1.03.43l-2.69 2.628c-.563.576-.563 1.51 0 2.086l1.045 1.02c.563.576.563 1.51 0 2.086l2.062 2.016a1.47 1.47 0 0 0 2.062 0l5.833-5.71a.73.73 0 0 0 0-1.043l-5.833-5.71a.74.74 0 0 0-1.03 0l-2.062 2.016c-.282.287-.282.756 0 1.043l1.045 1.02c.282.287.282.756 0 1.043a.74.74 0 0 0-1.03 0l-1.045-1.02c-.563-.576-.563-1.51 0-2.086l2.69-2.628c.282-.287.656-.43 1.03-.43z" />
          </svg>
          <span className="sidebar-label">LeetCode</span>
        </a>
      )}
    </div>
  );
}
