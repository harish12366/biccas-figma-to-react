
function Hero() {
  return (
    <>
    <section className="hero-section">

      {/* Left Content */}
      <div className="hero-content">

        <h1>
          We're here to
          <br />
          Increase your
          <br />
          Productivity
        </h1>

        {/* Green Curved Vector */}
        <img
            src="/images/v.png"
            alt=""
            className="hero-curve"
            />

        {/* Description */}
        <p className="hero-description">
          Let's make your work more organize and easily using
          the Taskio Dashboard with many of the latest
          features in managing work every day.
        </p>

        {/* Buttons */}
        <div className="hero-buttons">

          <button className="trial-btn">
            Try free trial
          </button>

          <div className="demo-btn">
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="20"
                cy="20"
                r="15"
                stroke="#191A15"
                strokeWidth="1.5"
              />
              <path
                d="M17 13L26 20L17 27V13Z"
                fill="#191A15"
              />
            </svg>

            <span>View Demo</span>
          </div>

        </div>
      </div>

      {/* Right Illustration */}
      <div className="hero-image">
        <img
          src="/images/h.png"
          alt="Biccas productivity dashboard illustration"
        />
      </div>

    </section>
       <section className="trusted-section">
        <h2>More than 25,000 teams use Collabs</h2>

        <div className="trusted-logos">
          <img src="/images/Logo.png" alt="Trusted Companies" />
        </div>
      </section>
      </>
  );
}

export default Hero;
