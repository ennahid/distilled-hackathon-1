const STEP_LABELS = [
  "Choose your category",
  "Enter ad details",
  "Choose your ad type",
  "Payment method",
];

type ProgressStepsProps = {
  currentStep: number;
  /** Called when a navigable (current or already-completed) step is clicked. */
  onStepClick?: (index: number) => void;
};

function Dot({ state }: { state: "current" | "done" | "upcoming" }) {
  if (state === "current") {
    return (
      <span className="relative z-10 flex h-[15px] w-[15px] items-center justify-center rounded-full border border-[#c4cbd1] bg-white">
        <span className="h-[7px] w-[7px] rounded-full bg-[#3a3a3a]" />
      </span>
    );
  }
  if (state === "done") {
    return (
      <span className="relative z-10 block h-[10px] w-[10px] rounded-full bg-[#9aa4ad]" />
    );
  }
  return (
    <span className="relative z-10 block h-[10px] w-[10px] rounded-full border border-[#cfd6dc] bg-[#d7dde2]" />
  );
}

export default function ProgressSteps({
  currentStep,
  onStepClick,
}: ProgressStepsProps) {
  return (
    <div className="mx-auto max-w-[760px] px-8 pb-3 pt-7">
      {/* Labels */}
      <div className="flex">
        {STEP_LABELS.map((label, i) => {
          const isCurrent = i === currentStep;
          const isDone = i < currentStep;
          const navigable = onStepClick && i <= currentStep;
          return (
            <div key={label} className="flex-1 text-center">
              <button
                type="button"
                disabled={!navigable}
                onClick={() => navigable && onStepClick?.(i)}
                className={`text-[13px] ${
                  isCurrent
                    ? "font-bold text-[#333]"
                    : isDone
                      ? "text-[#555]"
                      : "text-[#9aa4ad]"
                } ${navigable ? "cursor-pointer hover:underline" : "cursor-default"}`}
              >
                {label}
              </button>
            </div>
          );
        })}
      </div>

      {/* Connector line + dots */}
      <div className="relative mt-2.5">
        <div className="absolute left-[12%] right-[12%] top-1/2 h-px -translate-y-1/2 bg-[#d8dde1]" />
        <div className="relative flex">
          {STEP_LABELS.map((label, i) => (
            <div key={label} className="flex flex-1 justify-center">
              <Dot
                state={
                  i === currentStep
                    ? "current"
                    : i < currentStep
                      ? "done"
                      : "upcoming"
                }
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
