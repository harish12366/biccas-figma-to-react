

function Features() {
  const features = [
    {
      image: "/images/collab.png",
      title: "Collaboration Teams",
      description:
        "Here you can handle projects together with team virtually",
    },
    {
      image: "/images/cloud.png",
      title: "Cloud Storage",
      description:
        "No need to worry about storage because we provide storage up to 2 TB",
    },
    {
      image: "/images/daily.png",
      title: "Daily Analytics",
      description:
        "We always provide useful information to make it easier for you every day",
    },
  ];

  return (
    <section className="features-section">

      {/* Top Content */}
      <div className="features-header">

        <h2>Our Features You Can Get</h2>

        <p>
          We offer a variety of interesting features that can
          help increase your productivity at work and manage
          your projects easily.
        </p>

        <button className="features-btn">
          Get Started
        </button>

      </div>

      {/* Feature Cards */}
      <div className="features-grid">

        {features.map((feature, index) => (
          <div className="feature-card" key={index}>

            <img
              src={feature.image}
              alt={feature.title}
            />

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Features;
