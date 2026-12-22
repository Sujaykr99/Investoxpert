import Link from "next/link";
import { CircleHelp, Phone } from "lucide-react";
import { questions } from "@/data/content";
import { Logo, Contact } from "./Shared";
import Dialog from "./Dialog";
export function ContactSection() {
  return (
    <>
      <section className="connect" id="contact">
        <div className="wrap">
          <h2>Your Dream Home Is Just One Connection Away</h2>
          <p>
            A personalized experience, expert guidance, and the right
            opportunities, all connected to help you invest with confidence.
          </p>
          <Contact label="Connect With Us Now" />
        </div>
      </section>
      <section className="faq">
        <div className="faqInner">
          <p className="eyebrow">Frequently Asked Questions</p>
          <h2>
            Let’s Start <span>A Conversation</span>
          </h2>
          <div className="actions">
            <Contact label="Schedule a free consultation" />
            <a href="tel:+919880083870">
              <Phone size={18} />
              Talk to an investment advisor
            </a>
          </div>
          <div className="questions">
            <div>
              <CircleHelp />
              <div>
                <h3>Still have questions?</h3>
                <p>
                  Explore Answers To Some Of The Most Common Queries From
                  Investors Like You.
                </p>
                <Dialog
                  title="Frequently asked questions"
                  className="more"
                  trigger="VIEW ALL FAQs　→"
                >
                  {questions.map(([q, a]) => (
                    <div key={q}>
                      <h3>{q}</h3>
                      <p>{a}</p>
                    </div>
                  ))}
                </Dialog>
              </div>
            </div>
            <div>
              {questions.slice(0, 5).map(([q, a]) => (
                <details key={q} name="faq">
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export function Footer() {
  return (
    <footer>
      <div>
        <Logo />
        <p>
          InvestoXpert is one of the fastest growing companies in real estate
          arena offering comprehensive real estate solutions to fulfill myriad
          requirements of customers.
        </p>
      </div>
      <div>
        <h3>Contact Us</h3>
        <p>C–67, 2nd Floor, Sector 63, Noida, Uttar Pradesh 201301 (U.P)</p>
        <a href="tel:+919880083870">CALL US: 9880083870</a>
        <a href="mailto:info@investoxpert.com">
          MAIL US: info@investoxpert.com
        </a>
      </div>
      <nav>
        <h3>Contact Us</h3>
        <Link href="/">Home</Link>
        <a href="mailto:info@investoxpert.com?subject=Careers">Careers</a>
        <a href="#about">About Us</a>
        <a href="#contact">Contact Us</a>
      </nav>
      <nav>
        <h3>Resources</h3>
        <Dialog title="Privacy Policy" trigger="Privacy Policy">
          <p>
            This assignment preview uses URL parameters for searches. Avoid
            entering personal details. Email, phone and map links open external
            services where their own privacy policies apply.
          </p>
        </Dialog>
        <a href="#news">Blog</a>
      </nav>
    </footer>
  );
}
