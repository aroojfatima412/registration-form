import "./Home.css";

function Home() {
  return (
    <div className="home" id="home">
      <section className="hero">
        <div className="hero-content">
          <span className="welcome-tag">
             Welcome to Student Registration
          </span>

          <h1>
            Build Your Future <br />
            With <span>Education</span>
          </h1>

          <p>
            Start your academic journey with us. Register yourself, explore
            exciting courses and take the first step towards your dreams.
          </p>

          <a href="#registration" className="hero-btn">
            Register Now →
          </a>

          <div className="hero-stats">
            <div>
              <h3>Easy</h3>
              <span>Registration</span>
            </div>

            <div>
              <h3>Multiple</h3>
              <span>Courses</span>
            </div>

            <div>
              <h3>Simple</h3>
              <span>Process</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-circle">
            <span>🎓</span>
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Why Register With Us?</h2>

        <p className="features-subtitle">
          Everything you need to begin your learning journey.
        </p>

        <div className="feature-cards">
          <div className="feature-card">
            <span>📝</span>
            <h3>Easy Registration</h3>
            <p>
              Register yourself through our simple and user-friendly
              registration form.
            </p>
          </div>

          <div className="feature-card">
            <span>📖</span>
            <h3>Explore Courses</h3>
            <p>Choose your favourite course and start learning new skills.</p>
          </div>

          <div className="feature-card">
            <span>🎯</span>
            <h3>Achieve Goals</h3>
            <p>Take the first step towards your educational goals.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
