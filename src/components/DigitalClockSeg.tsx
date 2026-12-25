import { useEffect, useState, type HTMLAttributes } from "react";

export interface DigitalClockProps extends HTMLAttributes<HTMLDivElement> {
  seconds?: boolean;
  milliseconds?: boolean;
}

function formatCurrentTime(displaySeconds: boolean): string {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");

  if (displaySeconds) {
    return `${hours}:${minutes}:${seconds}`;
  }

  return `${hours}:${minutes}`;
}

export default function DigitalClock({ seconds = false, className, ...rest }: DigitalClockProps) {
  const [currentTime, setCurrentTime] = useState(formatCurrentTime(seconds));
  const mask = formatCurrentTime(seconds).replace(/\d/g, "0");

  useEffect(() => {
    let frameId = 0;

    const updateClock = () => {
      setCurrentTime(formatCurrentTime(seconds));
      frameId = requestAnimationFrame(updateClock);
    };

    frameId = requestAnimationFrame(updateClock);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const classes = [
    "relative font-bold text-[12.8cqw] py-4 leading-none flex items-center justify-center rounded-lg",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="@container w-full">
      {/* To change the padding we need to update `text-[12.8cqw]` and `py-4`. */}
      <div className={classes} {...rest}>
        <div className="font-dseg-7 absolute text-gray-700 select-none pointer-events-none">
          {mask.split("").map((ch, index) => (
            <span key={index} className={`m-1 py-2 rounded-md bg-gray-800 ${ch !== "0" && "bg-transparent"}`}>
              {ch}
            </span>
          ))}
        </div>
        <div className="font-dseg-7 relative">
          {currentTime.split("").map((ch, index) => (
            <span key={index} className={`m-1 py-2 ${[":", "."].includes(ch) && "text-gray-500"}`}>
              {ch}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
