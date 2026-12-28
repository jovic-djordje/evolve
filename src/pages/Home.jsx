import { useEffect, useRef } from "react"; // Imports React hooks for DOM references and lifecycle management.
import { indexProjects } from "../data/projects"; // Imports the project dataset used to render the cards.
import "./home.style.css"; // Imports the stylesheet for the Home component.

const COPIES = 3; // Number of duplicated project lists needed for seamless infinite scrolling in both directions.
const DRAG_SPEED = 1.05; // Multiplier controlling how far the strip moves per pixel of pointer drag.
const LERP = 0.14; // Smoothing factor for interpolating current scroll toward target scroll each frame.
const MIN_INACTIVE_OPACITY = 0.2; // Lowest allowed opacity for cards far from the center.
const OPACITY_DROP = 0.8; // Maximum opacity reduction applied at the edge of the focus radius.

const Home = () => {
  // Defines the Home page React component.
  const stripRef = useRef(null); // Holds a direct DOM reference to the scrollable strip container.
  const cardRefs = useRef([]); // Stores DOM references to every rendered card button across all copies.
  const snapRef = useRef(null); // Stores the debounced snap function so pointer handlers outside useEffect can call it.

  const drag = useRef({
    // Mutable ref holding drag gesture state without triggering React re-renders.
    active: false, // Tracks whether the user is currently dragging.
    startX: 0, // Initial horizontal pointer coordinate when the drag began.
    lastX: 0, // Previous horizontal pointer coordinate for velocity calculation.
    lastTime: 0, // Timestamp of the previous pointermove event in milliseconds.
    startScroll: 0, // Target scroll value captured at the start of the drag.
    velocity: 0, // Horizontal drag speed in pixels per millisecond.
    moved: 0, // Total horizontal distance moved during the current drag.
  });

  const scroll = useRef({
    // Mutable ref holding scroll physics state and the snap timer ID.
    target: 0, // Desired scrollLeft destination.
    current: 0, // Smoothed scrollLeft position currently rendered.
    snapTimer: null, // Timeout ID used to delay snapping after wheel or drag stops.
  });

  const loopProjects = Array.from(
    { length: COPIES },
    () => indexProjects,
  ).flat(); // Creates one flat array containing 3 copies of indexProjects.

  useEffect(() => {
    // Runs once on mount to initialize centering, animation, input listeners, and cleanup.
    const strip = stripRef.current; // Reads the DOM element for the strip container.
    if (!strip) return; // Exits early if the container ref is not mounted.

    const count = indexProjects.length; // Number of cards in a single copy of the dataset.
    const cards = cardRefs.current; // Local reference to the array of card DOM nodes.

    const getCenter = (card) => card.offsetLeft + card.offsetWidth / 2; // Returns a card's horizontal center relative to the strip content.
    const centerOf = (card) => getCenter(card) - strip.clientWidth / 2; // Computes the scrollLeft value that centers a card in the viewport.

    const getCycleWidth = () => {
      // Measures the width of one full card cycle including gaps.
      const a = cards[0]; // First card of the first copy.
      const b = cards[count]; // First card of the middle copy.
      return a && b ? b.offsetLeft - a.offsetLeft : strip.scrollWidth / COPIES; // Uses exact offset delta when available, otherwise falls back to a third of scrollWidth.
    };

    const findClosestCard = (refScroll) => {
      // Finds which card is horizontally closest to the center for a given scroll position.
      const stripCenter = refScroll + strip.clientWidth / 2; // Center X coordinate in content space.
      let best = null; // Closest card found so far.
      let bestDist = Infinity; // Smallest distance recorded so far.

      for (const card of cards) {
        // Iterates through every card reference.
        if (!card) continue; // Skips null/empty entries.
        const dist = Math.abs(stripCenter - getCenter(card)); // Absolute horizontal distance from the center line.
        if (dist < bestDist) {
          // Checks if this card is closer than the current best.
          bestDist = dist; // Updates the minimum distance.
          best = card; // Updates the closest card reference.
        }
      }
      return best; // Returns the nearest card element.
    };

    const snapNow = () => {
      // Sets the scroll target to center the nearest card once interaction stops.
      if (drag.current.active) return; // Does not snap while the user is actively dragging.
      const closest = findClosestCard(scroll.current.target); // Finds the card nearest to the projected target position.
      if (closest) scroll.current.target = centerOf(closest); // Updates target scroll to align that card in the center.
    };

    snapRef.current = (delay = 120) => {
      // Schedules a debounced snap after a short pause.
      clearTimeout(scroll.current.snapTimer); // Cancels any previously scheduled snap timer.
      scroll.current.snapTimer = setTimeout(snapNow, delay); // Queues snapNow after the given delay.
    };

    const updateFocus = () => {
      // Updates card opacity and active-class metadata based on current scrollLeft.
      const stripCenter = strip.scrollLeft + strip.clientWidth / 2; // Current viewport center in content coordinates.
      const radius = Math.max(strip.clientWidth * 0.45, 260); // Distance over which cards fade out from the center.
      const closest = findClosestCard(strip.scrollLeft); // Identifies the currently centered card.

      for (const card of cards) {
        // Loops over all cards to update their visual focus state.
        if (!card) continue; // Skips missing card refs.
        const dist = Math.abs(stripCenter - getCenter(card)); // Distance from the card's center to the strip center.
        const t = Math.min(dist / radius, 1); // Normalizes distance into a clamped 0..1 range.
        const opacity = Math.max(MIN_INACTIVE_OPACITY, 1 - t * OPACITY_DROP); // Computes fade opacity while respecting the minimum floor.

        card.style.opacity = opacity.toFixed(3); // Applies the calculated opacity directly to the DOM element.
        card.classList.toggle("is-active", card === closest); // Marks only the closest card as active so its details show.
      }
    };

    const wrapCycle = () => {
      // Silently wraps target and current scroll back into the middle copy to preserve infinite looping.
      const cycle = getCycleWidth(); // Gets the pixel distance of one full dataset cycle.
      if (!cycle) return; // Exits if layout dimensions are not ready yet.

      let shift = 0; // Accumulates how much the coordinate space shifts during wrapping.
      while (scroll.current.target > cycle * 2.2) {
        // Wraps rightward overflow back by one cycle.
        shift -= cycle; // Records the negative shift.
        scroll.current.target -= cycle; // Shifts target scroll left by one cycle.
        scroll.current.current -= cycle; // Shifts current scroll left by one cycle to prevent a visual jump.
      }
      while (scroll.current.target < cycle * 0.8) {
        // Wraps leftward underflow forward by one cycle.
        shift += cycle; // Records the positive shift.
        scroll.current.target += cycle; // Shifts target scroll right by one cycle.
        scroll.current.current += cycle; // Shifts current scroll right by one cycle to prevent a visual jump.
      }

      if (shift !== 0 && drag.current.active) {
        // Adjusts drag.startScroll so an active pointer drag does not jump after a wrap.
        drag.current.startScroll += shift; // Applies the wrap delta to the baseline scroll position.
      }
    };

    const firstMiddle = cards[count]; // Selects the first card of the middle copy as the initial hero item.
    if (firstMiddle) {
      // Ensures the reference exists before centering.
      const startPos = centerOf(firstMiddle); // Computes scrollLeft to center card #1.
      scroll.current.target = startPos; // Initializes target scroll to card #1.
      scroll.current.current = startPos; // Initializes current scroll to card #1.
      strip.scrollLeft = startPos; // Immediately places the DOM strip at card #1 without animation.
    }

    let rafId; // Stores the requestAnimationFrame handle for cleanup.
    const tick = () => {
      // Runs every frame to advance scroll physics, wrapping, DOM scroll, and focus updates.
      const factor = drag.current.active ? 0.55 : LERP; // Uses tighter tracking during drag and softer inertia when released.
      scroll.current.current +=
        (scroll.current.target - scroll.current.current) * factor; // Interpolates current scroll toward target scroll.

      wrapCycle(); // Keeps scroll coordinates inside the middle loop boundaries.
      strip.scrollLeft = scroll.current.current; // Writes the interpolated scroll position to the DOM.
      updateFocus(); // Recalculates card opacity and active state.

      rafId = requestAnimationFrame(tick); // Schedules the next animation frame.
    };
    rafId = requestAnimationFrame(tick); // Starts the animation loop.

    const onWheel = (e) => {
      // Converts mouse wheel or trackpad scrolling into horizontal target movement.
      e.preventDefault(); // Prevents default vertical page scrolling while over the strip.
      const delta =
        Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX; // Picks the dominant scroll axis.
      scroll.current.target += Math.max(-350, Math.min(350, delta)); // Adds a clamped delta to target scroll.
      snapRef.current?.(150); // Schedules snapping after wheel input pauses.
    };

    const onResize = () => {
      // Re-centers the currently closest card when the viewport is resized.
      const closest = findClosestCard(strip.scrollLeft); // Finds the card nearest the current center.
      if (!closest) return; // Exits if no card is available.
      const pos = centerOf(closest); // Computes the new centered scrollLeft for that card.
      scroll.current.target = pos; // Syncs target scroll.
      scroll.current.current = pos; // Syncs current scroll.
      strip.scrollLeft = pos; // Applies the adjusted scroll position immediately.
    };

    strip.addEventListener("wheel", onWheel, { passive: false }); // Registers wheel listener with passive: false so preventDefault works.
    window.addEventListener("resize", onResize); // Registers window resize listener.

    return () => {
      // Cleans up animation frames, timers, and event listeners on unmount.
      cancelAnimationFrame(rafId); // Stops the requestAnimationFrame loop.
      clearTimeout(scroll.current.snapTimer); // Clears any pending snap timeout.
      strip.removeEventListener("wheel", onWheel); // Removes the wheel listener.
      window.removeEventListener("resize", onResize); // Removes the resize listener.
    };
  }, []); // Empty dependency array ensures setup runs only once.

  const handlePointerDown = (e) => {
    // Starts a pointer drag gesture.
    if (e.pointerType === "mouse" && e.button !== 0) return; // Ignores non-primary mouse buttons.
    clearTimeout(scroll.current.snapTimer); // Cancels pending snap while the user grabs the strip.
    drag.current = {
      // Resets drag tracking state for the new gesture.
      active: true, // Marks drag as active.
      startX: e.clientX, // Records starting X position.
      lastX: e.clientX, // Initializes previous X position.
      lastTime: performance.now(), // Initializes timestamp for velocity math.
      startScroll: scroll.current.target, // Captures starting target scroll.
      velocity: 0, // Resets velocity.
      moved: 0, // Resets moved distance.
    };
    stripRef.current?.setPointerCapture?.(e.pointerId); // Captures pointer events even if the cursor leaves the strip.
  };

  const handlePointerMove = (e) => {
    // Updates target scroll and velocity while dragging.
    if (!drag.current.active) return; // Ignores movement when not dragging.
    const now = performance.now(); // Current high-resolution timestamp.
    const dt = Math.max(now - drag.current.lastTime, 1); // Elapsed time since the last move event (at least 1ms).
    const dx = e.clientX - drag.current.startX; // Total horizontal drag delta from the start point.

    drag.current.velocity = (e.clientX - drag.current.lastX) / dt; // Computes frame-rate-independent pointer velocity.
    drag.current.lastX = e.clientX; // Updates last X position.
    drag.current.lastTime = now; // Updates last event timestamp.
    drag.current.moved = Math.abs(dx); // Stores absolute movement distance.
    scroll.current.target = drag.current.startScroll - dx * DRAG_SPEED; // Moves the strip opposite to pointer movement.
  };

  const handlePointerUp = (e) => {
    // Ends the drag gesture, applies momentum, and schedules snapping.
    if (!drag.current.active) return; // Ignores release events when no drag was active.
    drag.current.active = false; // Ends drag mode.
    stripRef.current?.releasePointerCapture?.(e.pointerId); // Releases pointer capture on the strip.

    scroll.current.target -= drag.current.velocity * 180; // Applies inertia in the release direction.
    snapRef.current?.(90); // Schedules a snap to the nearest card after momentum settles.
  };

  const handleClick = (e) => {
    // Prevents accidental card navigation after a drag gesture.
    if (drag.current.moved > 6) e.preventDefault(); // Cancels click if the pointer moved more than 6px.
  };

  return (
    // Renders the component markup.
    <main className="home-page">
      {" "}
      {/* Outer page wrapper. */}
      <div // Scrollable horizontal strip container.
        className="strip-holder" // Applies strip layout and cursor styles.
        ref={stripRef} // Connects the DOM node to stripRef.
        onPointerDown={handlePointerDown} // Starts drag on pointer press.
        onPointerMove={handlePointerMove} // Tracks drag movement.
        onPointerUp={handlePointerUp} // Finishes drag on pointer release.
        onPointerCancel={handlePointerUp} // Finishes drag if the browser cancels the pointer.
      >
        {loopProjects.map(
          (
            project,
            idx, // Renders each project card across all duplicated copies.
          ) => (
            <button // Interactive card wrapper.
              type="button" // Prevents accidental form submission.
              className="img-holder" // Applies card styling.
              key={`${project.id}-${idx}`} // Ensures unique React keys across duplicate copies.
              ref={(el) => {
                // Stores the card DOM element in cardRefs.
                cardRefs.current[idx] = el; // Assigns element by index.
              }}
              onClick={handleClick} // Guards against clicks triggered at the end of a drag.
            >
              <img // Project thumbnail image.
                src={project.src} // Image source URL.
                alt={project.alt} // Accessible alt text.
                className="home-img" // Applies image dimensions and fit rules.
                draggable={false} // Disables native browser image dragging.
                decoding="async" // Allows off-main-thread image decoding.
              />
              <div className="about-img">
                {" "}
                {/* Metadata container displayed below the image. */}
                <span className="img-num">{project.num}</span>{" "}
                {/* Displays the project index number. */}
                <div className="img-info">
                  {" "}
                  {/* Groups title and subtitle on the right. */}
                  <p className="img-title">{project.title}</p>{" "}
                  {/* Displays the project title. */}
                  <p className="img-sub">{project.sub}</p>{" "}
                  {/* Displays the project subtitle. */}
                </div>
              </div>
            </button>
          ),
        )}
      </div>
    </main>
  );
};

export default Home; // Exports Home as the default module export.
