import { FaGithub, FaLinkedin } from "react-icons/fa";
function Footer() {
  return (
    <footer>
      <p>
        <a href="https://github.com/kswalton02" target="_blank">
        <FaGithub size={28} />
        </a>
      </p>

      <p>
        <a href="https://linkedin.com/in/kyara-simone-walton-64135822b" target="_blank">
        <FaLinkedin size={28} />
        </a>
      </p>

      <p>© 2026 Kyara Walton</p>
    </footer>
  );
}

export default Footer;