export function AmbientBackground() {
  return (
    /* Feather-light ambient layer: static grid + 1 drifting color orb for locked 60fps on desktop & mobile */
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="cf-cyber-tiles absolute inset-0 opacity-60"
        style={{
          maskImage:
            'radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)',
        }}
      />
      <div
        className="cf-aurora-orb-a absolute -right-24 -top-24 h-[620px] w-[620px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(38,207,140,0.16) 0%, rgba(161,225,73,0.07) 40%, rgba(7,11,13,0) 70%)',
        }}
      />
    </div>
  );
}
