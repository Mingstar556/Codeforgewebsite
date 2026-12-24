export function AmbientBackground() {
  return (
    /* Feather-light ambient layer: static grid + 1 drifting color orb for locked 60fps on desktop & mobile */
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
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
