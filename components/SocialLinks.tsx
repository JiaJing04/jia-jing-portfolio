import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa6";

export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`social-links ${className}`}>
      <a href="https://github.com/JiaJing04" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <FaGithub aria-hidden="true" />
      </a>
      <a href="https://www.linkedin.com/in/jiajinghew/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <FaLinkedin aria-hidden="true" />
      </a>
      <a href="mailto:jiajinghew@gmail.com" aria-label="Email">
        <FaEnvelope aria-hidden="true" />
      </a>
    </div>
  );
}
