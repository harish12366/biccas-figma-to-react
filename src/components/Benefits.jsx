
const benefits = [
  "Free Consulting With Expert Saving Money",
  "Online Banking",
  "Investment Report Every Month",
  "Saving Money For The Future",
  "Online Transaction",
];

const Icon = ({ children, size = 20, width = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

function Benefits() {
  return (
    <section className="benefits-section">
      <div className="benefits-container">
        <div className="benefits-content">
          <h2>What Benefit Will You Get</h2>

          <ul className="benefits-list">
            {benefits.map((benefit) => (
              <li className="benefit-item" key={benefit}>
                <span className="tick">
                  <Icon size={18} width={3}><path d="M20 6 9 17l-5-5" /></Icon>
                </span>
                <p>{benefit}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="benefits-image">
          <img className="laptop-img" src="/images/laptop.png" alt="Laptop workspace" />

          <div className="profile-card">
            <img className="profile-avatar" src="/images/avatar.png" alt="Amanda Young" />
            <div className="profile-details">
              <h4>Amanda Young</h4>
              <p>Expert Saving Money</p>
            </div>
            <span className="profile-icon">
              <Icon><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /></Icon>
            </span>
          </div>

          <div className="income-card">
            <span>Total Income</span>
            <div className="income-details">
              <strong>$245.00</strong>
              <span className="income-chart">
                <Icon size={18}><path d="M6 20v-6M12 20V4M18 20V10" /></Icon>
              </span>
            </div>
          </div>

          <div className="floating-icon">
            <Icon>
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" />
            </Icon>
          </div>

          <div className="success-card">
            <span className="success-icon">
              <Icon size={24}><circle cx="12" cy="12" r="10" /><path d="m8 12 3 3 5-6" /></Icon>
            </span>
            <p>Money Transfer Successful</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Benefits;