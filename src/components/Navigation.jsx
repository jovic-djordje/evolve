import { useEffect, useState } from "react"; // Imports React's useEffect hook (side effects/timers) and useState hook (reactive UI state).
import "./nav.style.css"; // Loads the CSS stylesheet that styles the navigation bar.
import { Link, NavLink } from "react-router-dom"; // Imports routing components for navigation links (NavLink also tracks active route state).

const CAPE_TOWN_TIME_ZONE = "Africa/Johannesburg"; // Stores the IANA time zone identifier for Cape Town (SAST, UTC+2).

const capeTownFormatter = new Intl.DateTimeFormat("en-GB", {
  // Creates a reusable formatter once at module load for performance.
  timeZone: CAPE_TOWN_TIME_ZONE, // Forces formatting into Cape Town's local time zone regardless of the user's device clock.
  hour: "2-digit", // Always renders hours with two digits (e.g., 09 instead of 9).
  minute: "2-digit", // Always renders minutes with two digits.
  second: "2-digit", // Always renders seconds with two digits.
  hour12: false, // Uses 24-hour clock format instead of 12-hour AM/PM.
}); // Ends the Intl.DateTimeFormat configuration object.

const formatCapeTownTime = (date) => capeTownFormatter.format(date); // Helper function that converts a Date object into a formatted time string.

const Navigation = () => {
  // Defines the Navigation functional component.
  const [capeTownTime, setCapeTownTime] = useState(
    () =>
      // Initializes state lazily so the formatter runs only on the first render.
      formatCapeTownTime(new Date()), // Computes the initial Cape Town time string from the current timestamp.
  ); // Closes the useState call.

  useEffect(() => {
    // Schedules a background effect after the component mounts.
    const intervalId = setInterval(() => {
      // Starts a recurring timer that fires every 1000ms (1 second).
      setCapeTownTime(formatCapeTownTime(new Date())); // Updates state with the latest formatted Cape Town time, triggering a re-render.
    }, 1000); // Sets the interval delay to 1 second.

    return () => clearInterval(intervalId); // Cleanup function: stops the timer when unmounting or re-running the effect.
  }, []); // Empty dependency array means this effect sets up once on mount.

  return (
    // Returns the JSX markup rendered by Navigation.
    <header>
      {" "}
      {/* Semantic top-level page header landmark. */}
      <div className="header-holder">
        {" "}
        {/* Flex/grid wrapper aligning the brand, clock, and navigation links. */}
        <Link to="/" className="logo-link">
          {" "}
          {/* Navigates back to the homepage when clicking the brand logo. */}
          <span className="logo">Evolve</span>{" "}
          {/* Displays the Evolve brand text. */}
        </Link>{" "}
        {/* Closes the logo Link. */}
        <div className="center">
          {" "}
          {/* Center column holding the live clock and city label. */}
          <span className="cape-town-time">{capeTownTime}</span>{" "}
          {/* Renders the live HH:MM:SS clock for Cape Town. */}
          <span className="city-label">Cape Town</span>{" "}
          {/* Displays the city name beneath/beside the clock. */}
        </div>{" "}
        {/* Closes the center container. */}
        <nav className="nav-header">
          {" "}
          {/* Main navigation landmark for top-level routes. */}
          <NavLink to="/">Projects</NavLink>{" "}
          {/* Link to the Projects/Home route. */}
          <NavLink to="/about">About</NavLink> {/* Link to the About route. */}
          <NavLink to="/studio">Studio</NavLink>{" "}
          {/* Link to the Studio route. */}
          <NavLink to="/contact">Contact</NavLink>{" "}
          {/* Link to the Contact route. */}
        </nav>{" "}
        {/* Closes the nav element. */}
      </div>{" "}
      {/* Closes header-holder. */}
    </header> // Closes the header element.
  ); // Ends the return statement.
}; // Ends the Navigation component.

export default Navigation; // Exports Navigation as the default module export.
