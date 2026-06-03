export function ClickableRiskArea({ isRisk, isSelected, onClick, children, showFeedback }) {
  let classes = "relative rounded-xl cursor-pointer transition-all border-2 border-transparent block w-full text-left ";

  if (showFeedback) {
    if (isRisk && isSelected) {
      classes += "ring-4 ring-success bg-success/10 border-success shadow-lg scale-[1.01]";
    } else if (isRisk && !isSelected) {
      classes += "ring-4 ring-error bg-error/10 border-error opacity-80";
    } else if (!isRisk && isSelected) {
      classes += "ring-4 ring-error bg-error/10 border-error opacity-80";
    } else {
      classes += "opacity-50 pointer-events-none";
    }
  } else {
    if (isSelected) {
      classes += "ring-4 ring-primary bg-primary/5 border-primary shadow-lg scale-[1.02] z-10";
    } else {
      classes += "hover:bg-gray-50 hover:scale-[1.01] hover:shadow-md hover:border-gray-200";
    }
  }

  return (
    <button onClick={onClick} className={classes} disabled={showFeedback}>
      {children}
    </button>
  );
}
