
function Support() {
  return (
    <section className="support-section">

      {/* LEFT CONTENT */}

      <div className="support-left">

        <h2>
          How we support our partner
          all over the world
        </h2>

        <p className="support-description">
          SaaS become a common delivery model for many
          business application, including office software,
          messaging software, payroll processing software,
          DBMS software, management software
        </p>

        {/* RATINGS */}

        <div className="support-ratings">

          <div className="rating-item">
            <div className="rating-stars">★★★★★</div>

            <p>
              <strong>4.9</strong> / 5 rating
            </p>

            <h4>Databricks</h4>
          </div>

         <div className="rating-item">
       <div className="rating-stars">
       <span>★★★★</span><span className="empty-star">★</span>
       </div>
        <p>
            <strong>4.8</strong> / 5 rating
        </p>

        <h4>Chainalysis</h4>
        </div>

        </div>
      </div>

      {/* RIGHT CONTENT */}

      <div className="support-right">

        <div className="support-feature publishing">
          <img src="/images/publishing.png" alt="" />

          <div>
            <h3>Publishing</h3>
            <p>
              Plan, collaborate, and publishing your
              content that drives meaningful engagement
              and growth for your brand
            </p>
          </div>
        </div>

        <div className="support-feature analytics">
  <img src="/images/analytics.png" alt="" />

            <div>
                <h3>Analytics</h3>
                <p>
                Analyze your performance and create gorgeous report
                </p>
            </div>
            </div>
        <div className="support-feature engagement">
          <img src="/images/engagement.png" alt="" />

          <div>
            <h3>Engagement</h3>
            <p>
              Quickly navigate and engage with your audience
            </p>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Support;
