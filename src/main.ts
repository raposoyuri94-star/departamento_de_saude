import "@fontsource/great-vibes/latin.css";
import "./styles.css";
import { config } from "./config";
import { Snow } from "./snow";
import { burst } from "./confetti";

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
new Snow(document.querySelector("canvas")!, reduced);
const main = document.querySelector("main")!;
const gift = document.querySelector<HTMLButtonElement>("#gift")!;
const card = document.querySelector("article")!;
const inside = document.querySelector<HTMLElement>("#inside")!;
const cover = document.querySelector("#cover")!;
const replay = document.querySelector<HTMLButtonElement>("#replay")!;
const sparks = document.querySelector<HTMLElement>("#burst")!;
const name =
  new URLSearchParams(location.search).get("to")?.trim() ||
  config.recipientName;
inside.querySelector("h2")!.textContent = "Olá, " + name + "!";
inside.querySelector("p")!.textContent = config.message;
inside.querySelector("#sign-off")!.textContent = config.signOff;
inside.querySelector("strong")!.textContent = config.senderName;
document.querySelectorAll(".institution").forEach((el) => (el.textContent = config.institution));
if (matchMedia("(pointer: coarse)").matches) {
  document.querySelector("#hint")!.textContent = "Toca para abrir";
  gift.setAttribute("aria-label", "Toca para abrir o presente de Natal");
}

function setState(state: "entrance" | "opening" | "card") {
  main.dataset.state = state;
  gift.inert = state !== "entrance";
  card.hidden = state !== "card";
  replay.hidden = state !== "card";
}
let flipTimer: number;
gift.onclick = () => {
  if (main.dataset.state !== "entrance") return;
  setState("opening");
  if (!reduced.matches)
    window.setTimeout(() => {
      if (!reduced.matches) burst(sparks);
    }, 300);
  window.setTimeout(
    () => {
      setState("card");
      replay.focus({ preventScroll: true });
      flipTimer = window.setTimeout(() => {
        card.classList.add("open");
        cover.setAttribute("aria-hidden", "true");
        inside.removeAttribute("aria-hidden");
        inside.focus({ preventScroll: true });
      }, 2100);
    },
    reduced.matches ? 180 : 900,
  );
};
replay.onclick = () => {
  clearTimeout(flipTimer);
  setState("entrance");
  sparks.replaceChildren();
  card.classList.remove("open");
  inside.scrollTop = 0;
  inside.setAttribute("aria-hidden", "true");
  cover.removeAttribute("aria-hidden");
  gift.focus({ preventScroll: true });
};

const music = document.querySelector<HTMLButtonElement>("#music")!;
if (config.musicPath) {
  const track = new Audio(config.musicPath);
  track.preload = "auto";
  track.loop = true;
  track.volume = 0.3;
  music.hidden = false;
  let userPaused = false;
  const label = () => {
    music.textContent = track.paused ? "▶ Tocar música" : "⏸ Pausar música";
    music.setAttribute("aria-pressed", String(!track.paused));
  };
  // pause() keeps the position, so play() resumes where it stopped.
  const start = () => {
    if (userPaused || !track.paused) return;
    track.play().then(label, label);
  };
  track.onplay = track.onpause = label;
  label();
  start(); // browsers may block this until the first click/tap
  const firstTouch = (e: Event) => {
    if (e.target === music) return;
    start();
    removeEventListener("pointerdown", firstTouch);
    removeEventListener("keydown", firstTouch);
  };
  addEventListener("pointerdown", firstTouch);
  addEventListener("keydown", firstTouch);
  music.onclick = (e) => {
    e.stopPropagation();
    if (track.paused) {
      userPaused = false;
      track.play().catch(() => (music.textContent = "Música indisponível"));
    } else {
      userPaused = true;
      track.pause();
    }
  };
}

// Three scallops of warm bulbs, with a fixed spacing on small screens.
function scenery() {
  const lights = document.querySelector("#lights")!;
  const forest = document.querySelector("#forest")!;
  const spans = Math.max(1, Math.round(innerWidth / 460));
  lights.innerHTML = Array.from({ length: spans }, () => {
    const count = Math.round(innerWidth / spans / 48);
    return (
      "<div>" +
      Array.from({ length: count }, (_, i) => {
        const t = (i + 0.5) / count;
        return `<i style="left:${100 * t}%;top:${100 * Math.sqrt(1 - (2 * t - 1) ** 2)}%;animation-delay:-${i * 1.7}s"></i>`;
      }).join("") +
      "</div>"
    );
  }).join("");
  const count = Math.ceil(innerWidth / 26);
  forest.innerHTML = [0, 1, 2]
    .map(
      (layer) =>
        "<div>" +
        Array.from({ length: count + 1 }, (_, i) => {
          const edge = Math.abs((2 * i) / count - 1);
          const height =
            (9 + edge ** 2 * 22) * (1 + 0.26 * Math.cos(i * 43 + layer * 5)) -
            layer * 2;
          return `<i style="left:${(100 * i) / count}%;height:${height}svh"></i>`;
        }).join("") +
        "</div>",
    )
    .join("");
}
scenery();
window.addEventListener("resize", scenery);
