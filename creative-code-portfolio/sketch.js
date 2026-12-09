// A lightweight p5.js sketch integrated as a local project file.
// Move your pointer across the canvas to bend the field of luminous loops.
const heroSketch = (p) => {
  const particles = [];
  let canvasHost;
  let w = 0;
  let h = 0;
  const colors = ['#d4fa53', '#92d6bd', '#ffe39b', '#f0f0e8'];

  class Particle {
    constructor(index) {
      this.index = index;
      this.phase = p.random(p.TWO_PI);
      this.speed = p.random(0.0018, 0.0042);
      this.radius = p.random(0.8, 2.4);
      this.color = colors[index % colors.length];
    }

    draw(t) {
      const angle = this.phase + t * this.speed;
      const radius = Math.min(w, h) * (0.13 + (this.index % 17) * 0.009);
      const mx = p.mouseX > 0 && p.mouseX < w ? p.map(p.mouseX, 0, w, -18, 18) : 0;
      const my = p.mouseY > 0 && p.mouseY < h ? p.map(p.mouseY, 0, h, -18, 18) : 0;
      const x = w / 2 + Math.cos(angle) * radius + mx * Math.sin(angle * 0.7);
      const y = h / 2 + Math.sin(angle * 1.31) * radius * 0.77 + my * Math.cos(angle);
      p.noStroke();
      p.fill(this.color);
      p.circle(x, y, this.radius * (1 + Math.sin(t * 0.02 + this.phase) * 0.3));
    }
  }

  function resizeSketch() {
    if (!canvasHost) return;
    const rect = canvasHost.getBoundingClientRect();
    w = Math.max(1, rect.width);
    h = Math.max(1, rect.height);
    p.resizeCanvas(w, h);
  }

  p.setup = () => {
    canvasHost = document.getElementById('hero-sketch');
    if (!canvasHost) return;
    const rect = canvasHost.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    const canvas = p.createCanvas(w, h);
    canvas.parent(canvasHost);
    canvas.elt.setAttribute('aria-hidden', 'true');
    p.pixelDensity(Math.min(window.devicePixelRatio || 1, 1.5));
    p.background('#1b2117');
    for (let i = 0; i < 145; i += 1) particles.push(new Particle(i));
    window.addEventListener('resize', resizeSketch, { passive: true });
  };

  p.draw = () => {
    p.background(27, 33, 23, 35);
    p.push();
    p.noFill();
    p.stroke(212, 250, 83, 22);
    p.strokeWeight(1);
    for (let i = 0; i < 8; i += 1) {
      const pulse = Math.sin(p.frameCount * 0.008 + i * 0.34) * 6;
      p.ellipse(w / 2, h / 2, w * (0.24 + i * 0.065) + pulse, h * (0.24 + i * 0.065) + pulse);
    }
    p.pop();
    particles.forEach((particle) => particle.draw(p.frameCount));
    p.noStroke();
    p.fill('#f0f0e8');
    p.circle(w / 2, h / 2, 5);
  };
};

new p5(heroSketch);

