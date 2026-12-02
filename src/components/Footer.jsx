import "../styles/footer.css";

import { footerLeftLinks, footerRightLinks } from "../assets/data";

export default function Footer() {
    return (
        <footer className="site-footer">
            <span className="site-footer-links">
                {footerLeftLinks.map((link) => (
                    <a href={link.path} key={link.id}>
                        {link.name}
                    </a>
                ))}
            </span>
            <span className="site-footer-links">
                {footerRightLinks.map((link) => (
                    <a
                        href={link.path}
                        target="_blank"
                        rel="noopener"
                        key={link.id}
                    >
                        {link.logo}
                        {link.name}
                        {link.newTab && (
                            <svg
                                className="site-footer-new-tab-icon"
                                aria-hidden="true"
                                viewBox="0 -960 960 960"
                            >
                                <path d="M180-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h279v60H180v600h600v-279h60v279q0 24-18 42t-42 18H180Zm202-219-42-43 398-398H519v-60h321v321h-60v-218L382-339Z" />
                            </svg>
                        )}
                    </a>
                ))}
            </span>
        </footer>
    );
}
