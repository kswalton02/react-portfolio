import { useState } from "react";

function About() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="about">
      

      <img
        src="/images/profile.JPG"
        alt="Professional portrait of Kyara Walton"
        width="200"
      />

      <p>
        I am a Web Development student who enjoys building responsive websites
        and learning modern technologies such as React, Node.js, Express, and
        MongoDB. I enjoy solving problems through code and continuously
        improving my frontend and backend development skills.
      </p>

      <button onClick={() => setShowMore(!showMore)}>
        {showMore ? "Show Less" : "Learn More"}
      </button>

      {showMore && (
        <p>
          I have built projects using JavaScript, Vue, React, Express,
          MongoDB, WordPress, and GitHub. My goal is to become a Full-Stack
          Software Developer.
        </p>
      )}
    </section>
  );
}

export default About;