import { useNavigate } from "react-router-dom";

interface StartPracticeButtonProps {
  label?: string;
  className?: string;
}

/** Navigates to the Practice page — use instead of raw Link for reliability */
export function StartPracticeButton({
  label = "Start Practice →",
  className = "",
}: StartPracticeButtonProps) {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate("/practice")}
      className={`btn-primary animate-slide-up text-lg ${className}`.trim()}
    >
      {label}
    </button>
  );
}
