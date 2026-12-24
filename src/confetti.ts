export function burst(host: HTMLElement) {
  for (let i = 0; i < 44; i++) {
    const bit = document.createElement("i");
    bit.style.background = ["#ffda76", "#ff4949", "#41de93"][i % 3];
    const angle = Math.random() * Math.PI * 2;
    const radius = 110 + Math.random() * 180;
    bit.style.setProperty("--x", Math.cos(angle) * radius + "px");
    bit.style.setProperty("--y", Math.sin(angle) * radius - 60 + "px");
    bit.onanimationend = () => bit.remove();
    host.append(bit);
  }
}
