import Link from "next/link";
import { ArrowRight, Award, Building2, CheckCircle2, Phone } from "lucide-react";
import { CountUp } from "@/app/client";
import { Eyebrow } from "@/app/site-components";
import styles from "./HeroBanner.module.css";

export function HeroBanner() {
  return (
    <section className={`home-hero ${styles.homeHero}`}>
      <div className="shell hero-layout">
        <div className="hero-copy">
          <Eyebrow>ADVANCED EYE CARE</Eyebrow>
          <h1>
            GENTLE CARE FOR{" "}
            <br />
            <span>YOUR PRECIOUS EYES</span>
          </h1>
          <p>
            Experience advanced ophthalmology care with cutting-edge technology and compassionate specialists dedicated to preserving and enhancing your vision.
          </p>
          <div className="hero-buttons">
            <Link
              className="button button-primary"
              href="/contact#contact-form"
              style={{ display: "flex", alignItems: "center", gap: "6px" }}
            >
              Book Consultation <ArrowRight size={18} />
            </Link>
            <a
              className="button button-outline"
              href="tel:+919179191939"
              style={{ display: "flex", alignItems: "center", gap: "6px" }}
            >
              Call Now <Phone size={18} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-metrics" aria-label="Shanti Eye Tech highlights">
            <div>
              <span className="metric-icon" aria-hidden="true">
                <Award size={20} strokeWidth={2} color="#22c44a" />
              </span>
              <span className="metric-copy">
                <b>
                  <CountUp value={20} suffix="+" />
                </b>
                <span>Clinical Ophthalmology Practice</span>
              </span>
            </div>
            <div>
              <span className="metric-icon" aria-hidden="true">
                <Building2 size={20} strokeWidth={2} color="#22c44a" />
              </span>
              <span className="metric-copy">
                <b>Modern OT</b>
                <span>Dedicated Surgical Suites</span>
              </span>
            </div>
            <div>
              <span className="metric-icon" aria-hidden="true">
                <CheckCircle2 size={20} strokeWidth={2} color="#22c44a" />
              </span>
              <span className="metric-copy">
                <b>Comprehensive Care</b>
                <span>Diagnostic &amp; Surgical Services</span>
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-image">
        <img
          src="/assets/solsanki_bg.webp"
          srcSet="/assets/solsanki_bg-600.webp 600w, /assets/solsanki_bg.webp 1200w"
          sizes="(max-width: 700px) 100vw, 50vw"
          alt=""
          className="hero-doctor-bg"
        />
        <img
          src="/assets/solanski.webp"
          srcSet="/assets/solanski-600.webp 600w, /assets/solanski.webp 1200w"
          sizes="(max-width: 700px) 100vw, 50vw"
          fetchPriority="high"
          alt="Dr. Solanki Specialist"
          className="hero-doctor-img"
        />
      </div>
    </section>
  );
}
