import { useState } from "react";

const plans = [
  { name: "Free", desc: ["Have a go and test your", "superpowers"], price: 0, button: "Signup for free",
    features: ["2 Users", "2 Files", "Public Share & Comments", "Chat Support", "New income apps"] },
  { name: "Pro", desc: ["Experiment the power", "of infinite possibilities"], price: 8, button: "Go to pro", featured: true,
    features: ["4 Users", "All apps", "Unlimited editable exports", "Folders and collaboration", "All incoming apps"] },
  { name: "Business", desc: ["Unveil new superpowers and", "join the Design League"], price: 16, button: "Go to Business",
    features: ["All the features of pro plan", "Account success Manager", "Single Sign-On (SSO)", "Co-conception program", "Collaboration-Soon"] },
];

function Pricing() {
  const [billing, setBilling] = useState("yearly");

  return (
    <section className="pricing">
      <h2>Choose Plan That’s<br />Right For You</h2>
      <p className="pricing-sub">Choose plan that works best for you, feel free to contact us</p>

      <div className="billing">
        {["monthly", "yearly"].map((type) => (
          <button key={type} type="button" aria-pressed={billing === type} onClick={() => setBilling(type)}>
            Bill {type === "monthly" ? "Monthly" : "Yearly"}
          </button>
        ))}
      </div>

      <div className="plans">
        {plans.map((plan) => (
          <article key={plan.name} className={plan.featured ? "plan featured" : "plan"}>
            <header>
              <h3>{plan.name}</h3>
              <p>{plan.desc[0]}<br />{plan.desc[1]}</p>
              <div className="price"><sup>$</sup>{plan.price}</div>
              {plan.featured && <span className="save">Save $50 a year</span>}
            </header>
            <div className="plan-body">
              <ul>
                {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <button type="button">{plan.button}</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Pricing;