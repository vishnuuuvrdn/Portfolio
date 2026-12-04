import Resume from "/Resume.pdf";
import "../styles/Resume.css";

export default function ResumeViewer() {
  return (
    <div className="resume-viewer">
      <iframe
        src={Resume}
        title="Resume Viewer"
        className="resume-frame"
      />
    </div>
  );
}
