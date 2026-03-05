const WaveDivider = ({ flip = false, color = "cream" }: { flip?: boolean; color?: string }) => {
  const colorMap: Record<string, string> = {
    cream: "hsl(220, 30%, 97%)",
    navy: "hsl(218, 60%, 10%)",
    sand: "hsl(40, 40%, 94%)",
  };
  const fill = colorMap[color] || colorMap.cream;

  return (
    <div className={`w-full overflow-hidden leading-none ${flip ? "rotate-180" : ""}`}>
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="w-[200%] h-16 md:h-20 animate-wave"
      >
        <path
          d={`M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1440,0 1440,40 L1440,80 L0,80 Z
              M1440,40 C1620,80 1800,0 1980,40 C2160,80 2340,0 2520,40 C2700,80 2880,0 2880,40 L2880,80 L1440,80 Z`}
          fill={fill}
        />
      </svg>
    </div>
  );
};

export default WaveDivider;
