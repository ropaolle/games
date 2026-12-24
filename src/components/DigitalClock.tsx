import { useEffect, useState, type HTMLAttributes } from "react";

type ClockFormat = { seconds: boolean; milliseconds: boolean };

export interface DigitalClockProps extends HTMLAttributes<HTMLDivElement> {
  time?: string;
  seconds?: boolean;
  milliseconds?: boolean;
}

function formatCurrentTime(format: ClockFormat): string {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  const milliseconds = String(now.getMilliseconds()).padStart(3, "0");

  if (format.milliseconds) {
    return `${hours}:${minutes}:${seconds}.${milliseconds}`;
  } else if (format.seconds) {
    return `${hours}:${minutes}:${seconds}`;
  }

  return `${hours}:${minutes}`;
}

export default function DigitalClock({
  // time,
  seconds = false,
  milliseconds = false,
  className,
  ...rest
}: DigitalClockProps) {
  const format = { seconds, milliseconds };
  const [currentTime, setCurrentTime] = useState(formatCurrentTime(format));
  const mask = formatCurrentTime(format).replace(/\d/g, "0");

  useEffect(() => {
    let frameId = 0;

    const updateClock = () => {
      setCurrentTime(formatCurrentTime(format));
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
        <span aria-hidden="true" className="font-dseg-7 absolute text-gray-600 select-none pointer-events-none">
          {mask}
        </span>
        <div className="font-dseg-7 relative">{currentTime}</div>
      </div>
    </div>
  );
}
