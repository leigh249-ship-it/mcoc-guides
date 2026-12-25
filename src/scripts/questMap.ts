// Zoom, route picking and scrolling for every drawn quest map (LegendsMap and RouteMap).
document.querySelectorAll<HTMLElement>('[data-legends-map]').forEach((root) => {
  const box = root.querySelector<HTMLElement>('[data-map-box]')!;
  const svg = root.querySelector<SVGElement>('[data-map-svg]')!;
  const widths = [1, 1.6, 2.4, 3.6, 5];
  // Small maps give their natural width, so they are not blown up to fill the box.
  const natural = Number(svg.dataset.width) || Infinity;
  let z = 0;
  let ready = false;
  const setWidth = () => { svg.style.width = `${Math.min(box.clientWidth, natural) * widths[z]}px`; };
  // Zoom keeps whatever is in the middle of the box in the middle.
  const zoom = (next: number) => {
    const cx = (box.scrollLeft + box.clientWidth / 2) / box.scrollWidth, cy = (box.scrollTop + box.clientHeight / 2) / box.scrollHeight;
    z = Math.max(0, Math.min(widths.length - 1, next));
    setWidth();
    box.scrollLeft = cx * box.scrollWidth - box.clientWidth / 2;
    box.scrollTop = cy * box.scrollHeight - box.clientHeight / 2;
    root.querySelectorAll<HTMLButtonElement>('[data-zoom]').forEach((b) => { b.disabled = b.dataset.zoom === '1' ? z === widths.length - 1 : z === 0; b.classList.toggle('opacity-40', b.disabled); });
  };
  const open = () => {
    if (ready || !box.clientWidth) return;
    ready = true;
    let first = box.clientWidth < 600 ? 2 : 0;
    if (natural !== Infinity) { first = 0; while (first < widths.length - 1 && (box.clientWidth * widths[first]) / natural < 0.75) first++; }
    zoom(first);
    // Open on the start tile when the whole map does not fit.
    const [sx, sy] = box.dataset.start!.split(',').map(Number);
    box.scrollLeft = sx * box.scrollWidth - box.clientWidth / 2;
    box.scrollTop = sy * box.scrollHeight - box.clientHeight / 2;
  };
  // A map inside a closed section has no size until it is opened; the box can also change width later.
  new ResizeObserver(() => { if (!ready) open(); else if (box.clientWidth) setWidth(); }).observe(box);
  open();
  root.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('button');
    if (!b) return;
    if (b.dataset.zoom) return zoom(z + Number(b.dataset.zoom));
    if (b.dataset.run === undefined) return;
    const run = b.dataset.run;
    root.querySelectorAll<HTMLElement>('[data-run]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    root.querySelectorAll('[data-run-line]').forEach((x) => x.classList.toggle('hidden', x.getAttribute('data-run-line') !== run));
    root.querySelectorAll('[data-run-steps]').forEach((x) => x.classList.toggle('hidden', x.getAttribute('data-run-steps') !== run));
    // Fade the markers the picked route does not pass.
    root.querySelectorAll('[data-on]').forEach((x) => x.classList.toggle('opacity-30', run !== '' && !x.getAttribute('data-on')!.split(' ').includes(run)));
  });
});
