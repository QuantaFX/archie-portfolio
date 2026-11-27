import downloadIcon from '../assets/download-icon.png';

interface ResumeTabProps {
  onDownload?: () => void;
}

export function ResumeTab({ onDownload }: ResumeTabProps) {
  return (
    <a
      className="resume-tab"
      href="/Archie_Junio_Resume.pdf"
      download="Archie_Junio_Resume.pdf"
      aria-label="Download Resume"
      onClick={onDownload}
    >
      <span className="resume-tab__label">Download Resume</span>
      <img
        className="resume-tab__icon"
        src={downloadIcon}
        alt=""
        draggable={false}
      />
    </a>
  );
}
