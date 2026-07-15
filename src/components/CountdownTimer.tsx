import { useEffect, useState } from "react";

interface CountdownTimerProps {
  className?: string;
}

export default function CountdownTimer({ className = "" }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<{
    hours: number;
    minutes: number;
    seconds: number;
  }>({ hours: 72, minutes: 0, seconds: 0 });

  useEffect(() => {
    // 72 hours in milliseconds
    const COUNTDOWN_DURATION = 72 * 60 * 60 * 1000;
    const storageKey = "mao_de_ferro_timer_start";

    let startTimeStr = localStorage.getItem(storageKey);
    let startTime = startTimeStr ? parseInt(startTimeStr, 10) : null;

    if (!startTime || isNaN(startTime)) {
      startTime = Date.now();
      localStorage.setItem(storageKey, startTime.toString());
    }

    const targetTime = startTime + COUNTDOWN_DURATION;

    const updateTimer = () => {
      const now = Date.now();
      const difference = targetTime - now;

      if (difference <= 0) {
        // Reset timer when it ends for continuous marketing preview,
        // or just freeze at 0. Let's reset it to start again to keep the page active and beautiful.
        localStorage.setItem(storageKey, Date.now().toString());
        setTimeLeft({ hours: 72, minutes: 0, seconds: 0 });
      } else {
        const totalSeconds = Math.floor(difference / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        setTimeLeft({ hours, minutes, seconds });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatNumber = (num: number) => {
    return num.toString().padStart(2, "0");
  };

  return (
    <div className={`flex items-center justify-center gap-2 md:gap-4 ${className}`} id="countdown-timer-container">
      {/* Hours */}
      <div className="flex flex-col items-center">
        <div className="flex gap-1">
          {formatNumber(timeLeft.hours)
            .split("")
            .map((digit, i) => (
              <div
                key={`h-${i}`}
                className="w-10 h-14 md:w-14 md:h-20 bg-neutral-950/70 border border-white/10 rounded-lg flex items-center justify-center text-xl md:text-3xl font-mono font-black text-amber-400 amber-glow glass metallic-border relative overflow-hidden"
              >
                <div className="absolute inset-x-0 top-0 h-[50%] bg-white/5 border-b border-black/30"></div>
                {digit}
              </div>
            ))}
        </div>
        <span className="text-[10px] md:text-xs uppercase tracking-widest text-neutral-400 mt-2 font-bold font-display">Horas</span>
      </div>

      <div className="text-xl md:text-3xl font-bold text-amber-400 pb-6">:</div>

      {/* Minutes */}
      <div className="flex flex-col items-center">
        <div className="flex gap-1">
          {formatNumber(timeLeft.minutes)
            .split("")
            .map((digit, i) => (
              <div
                key={`m-${i}`}
                className="w-10 h-14 md:w-14 md:h-20 bg-neutral-950/70 border border-white/10 rounded-lg flex items-center justify-center text-xl md:text-3xl font-mono font-black text-amber-400 amber-glow glass metallic-border relative overflow-hidden"
              >
                <div className="absolute inset-x-0 top-0 h-[50%] bg-white/5 border-b border-black/30"></div>
                {digit}
              </div>
            ))}
        </div>
        <span className="text-[10px] md:text-xs uppercase tracking-widest text-neutral-400 mt-2 font-bold font-display">Minutos</span>
      </div>

      <div className="text-xl md:text-3xl font-bold text-amber-400 pb-6">:</div>

      {/* Seconds */}
      <div className="flex flex-col items-center">
        <div className="flex gap-1">
          {formatNumber(timeLeft.seconds)
            .split("")
            .map((digit, i) => (
              <div
                key={`s-${i}`}
                className="w-10 h-14 md:w-14 md:h-20 bg-neutral-950/70 border border-white/10 rounded-lg flex items-center justify-center text-xl md:text-3xl font-mono font-black text-amber-400 amber-glow glass metallic-border relative overflow-hidden"
              >
                <div className="absolute inset-x-0 top-0 h-[50%] bg-white/5 border-b border-black/30"></div>
                {digit}
              </div>
            ))}
        </div>
        <span className="text-[10px] md:text-xs uppercase tracking-widest text-neutral-400 mt-2 font-bold font-display">Segundos</span>
      </div>
    </div>
  );
}
