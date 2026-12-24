export class Snow {
  private ctx: CanvasRenderingContext2D;
  private flakes: { x: number; y: number; r: number; phase: number }[] = [];
  private frame = 0;
  private last = 0;

  constructor(
    private canvas: HTMLCanvasElement,
    private reduced: MediaQueryList,
  ) {
    this.ctx = canvas.getContext("2d")!;
    window.addEventListener("resize", this.resize);
    document.addEventListener("visibilitychange", this.sync);
    reduced.addEventListener("change", this.sync);
    this.resize();
  }

  private resize = () => {
    const scale = Math.min(devicePixelRatio, 2);
    this.canvas.width = innerWidth * scale;
    this.canvas.height = innerHeight * scale;
    this.ctx.scale(scale, scale);
    this.flakes = Array.from(
      { length: Math.min(240, 50 + (innerWidth * innerHeight) / 5200) },
      () => ({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        r: 0.6 + Math.random() ** 3 * 2.4,
        phase: Math.random() * 6.28,
      }),
    );
    this.sync();
  };

  private sync = () => {
    cancelAnimationFrame(this.frame);
    this.ctx.clearRect(0, 0, innerWidth, innerHeight);
    if (document.hidden || this.reduced.matches) return;
    this.last = performance.now();
    this.frame = requestAnimationFrame(this.draw);
  };

  private draw = (now: number) => {
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    const ctx = this.ctx;
    ctx.fillStyle = "#fff";
    for (const f of this.flakes) {
      f.y += dt * (10 + 11 * f.r);
      f.x += dt * 12 * Math.sin(now * 0.0006 + f.phase);
      if (f.y > innerHeight + 3) {
        f.y = -3;
        f.x = Math.random() * innerWidth;
      }
    }
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const f of this.flakes) {
      ctx.globalAlpha = 0.5 + 0.32 * Math.sin(f.phase);
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    this.frame = requestAnimationFrame(this.draw);
  };
}
