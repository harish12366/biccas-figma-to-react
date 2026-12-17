
const columns = [
  { title: "Support", links: ["Help centre", "Account information", "About", "Contact us"] },
  { title: "Help and Solution", links: ["Talk to support", "Support docs", "System status", "Covid response"] },
  { title: "Product", links: ["Update", "Security", "Beta test", "Pricing product"] },
];

function Footer() {
  const stop = (e) => e.preventDefault();

  return (
    <footer className="site-footer">
      <div className="footer-wrap">
        <div className="footer-top">
          <div className="testimonial">
            <h2>People are Saying<br />About DoWhith</h2>
            <p className="intro">Everything you need to accept to payment and grow<br />your money of manage anywhere on planet</p>
            <span className="quote-mark" aria-hidden="true"><i /><i /></span>
            <blockquote>I am very helped by this E-wallet application , my days are very easy to use this application and its very helpful in my life , even I can pay a short time 😍</blockquote>
            <p className="author">_ Aria Zinanrio</p>
            <div className="avatars">
              {[1, 2, 3, 4].map((n) => <img key={n} src={`/images/user${n}.png`} alt="" />)}
              <button type="button" className="play" aria-label="Play video">▶</button>
            </div>
          </div>

          <form className="start-card" onSubmit={stop}>
            <img src="/images/coin.png" alt="" />
            <h3>Get Started</h3>
            <label htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="Enter your email" required />
            <label htmlFor="message">Message</label>
            <textarea id="message" placeholder="What are you say ?" />
            <button type="submit">Request Demo</button>
            <p>or <a href="#trial">Start Free Trial</a></p>
          </form>
        </div>

        <div className="footer-links">
          <div className="brand">
            <h2>Biccas</h2>
            <p>Get started now try our product</p>
            <form className="subscribe" onSubmit={stop}>
              <input type="email" placeholder="Enter your email here" aria-label="Email" required />
              <button type="submit" aria-label="Subscribe">→</button>
            </form>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4>{col.title}</h4>
              <ul>{col.links.map((link) => <li key={link}><a href="#">{link}</a></li>)}</ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>© 2022 Biccas Inc. Copyright and rights reserved</p>
          <p><a href="#">Terms and Conditions</a> • <a href="#">Privacy Policy</a></p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;