(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Hero: Three.js tool-network ---------- */
  function initHero() {
    const canvas = document.getElementById("hero-canvas");
    if (!canvas || !window.THREE) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 9;

    const NODE_COUNT = 60;
    const RADIUS = 5.2;
    const positions = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const v = new THREE.Vector3(
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 2
      ).normalize().multiplyScalar(RADIUS * (0.55 + Math.random() * 0.45));
      positions.push(v);
    }

    const pointGeo = new THREE.BufferGeometry();
    const pointArr = new Float32Array(NODE_COUNT * 3);
    positions.forEach((v, i) => {
      pointArr[i * 3] = v.x;
      pointArr[i * 3 + 1] = v.y;
      pointArr[i * 3 + 2] = v.z;
    });
    pointGeo.setAttribute("position", new THREE.BufferAttribute(pointArr, 3));

    const pointMat = new THREE.PointsMaterial({
      color: 0xff6a34,
      size: 0.09,
      transparent: true,
      opacity: 0.9,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(pointGeo, pointMat);
    scene.add(points);

    // connect nearby nodes
    const linkVerts = [];
    const LINK_DIST = 2.3;
    for (let i = 0; i < positions.length; i++) {
      for (let j = i + 1; j < positions.length; j++) {
        if (positions[i].distanceTo(positions[j]) < LINK_DIST) {
          linkVerts.push(positions[i].x, positions[i].y, positions[i].z);
          linkVerts.push(positions[j].x, positions[j].y, positions[j].z);
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(linkVerts), 3));
    const lineMat = new THREE.LineBasicMaterial({ color: 0x3a4258, transparent: true, opacity: 0.5 });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);

    const group = new THREE.Group();
    group.add(points, lines);
    scene.add(group);

    let targetRotX = 0, targetRotY = 0;
    let mouseX = 0, mouseY = 0;

    function resize() {
      const { clientWidth, clientHeight } = canvas.parentElement;
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
    }
    window.addEventListener("resize", resize);
    resize();

    window.addEventListener("pointermove", (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    let raf;
    function animate() {
      raf = requestAnimationFrame(animate);
      targetRotY += (mouseX * 0.4 - targetRotY) * 0.03;
      targetRotX += (mouseY * 0.25 - targetRotX) * 0.03;
      group.rotation.y += 0.0009;
      group.rotation.x = targetRotX;
      group.rotation.y += (targetRotY - group.rotation.y) * 0;
      camera.position.x = targetRotY * 1.2;
      camera.position.y = -targetRotX * 1.2;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    }

    if (reduceMotion) {
      resize();
      renderer.render(scene, camera);
    } else {
      animate();
    }
  }

  /* ---------- Counters ---------- */
  function initCounters() {
    document.querySelectorAll("[data-count]").forEach((el) => {
      const target = parseInt(el.getAttribute("data-count"), 10);
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          obs.disconnect();
          if (reduceMotion) {
            el.textContent = target;
            return;
          }
          const start = performance.now();
          const dur = 1200;
          function tick(now) {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased);
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        });
      }, { threshold: 0.6 });
      obs.observe(el);
    });
  }

  /* ---------- Scroll reveals ---------- */
  function initScroll() {
    if (!window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray(".reveal").forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    });

    const mockup = document.getElementById("toolszygo-mockup");
    if (mockup) {
      gsap.to(mockup, {
        rotateX: 0,
        rotateY: 0,
        ease: "none",
        scrollTrigger: {
          trigger: mockup,
          start: "top 90%",
          end: "top 40%",
          scrub: true,
        },
      });
    }

    const invoice = document.getElementById("invoice-card");
    if (invoice) {
      gsap.fromTo(
        invoice,
        { rotateX: -55, opacity: 0.3 },
        {
          rotateX: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: invoice,
            start: "top 90%",
            end: "top 45%",
            scrub: true,
          },
        }
      );
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    try { initHero(); } catch (e) { console.error("initHero failed:", e); }
    try { initCounters(); } catch (e) { console.error("initCounters failed:", e); }
    try { initScroll(); } catch (e) { console.error("initScroll failed:", e); }
  });
})();
