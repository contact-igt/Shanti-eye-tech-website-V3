import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CountUp } from "@/app/client";
import { Eyebrow } from "@/app/site-components";
import styles from "./DoctorSection.module.css";

function DoctorStatIcon({ type }: { type: "award" | "cap" | "people" | "book" }) {
  if (type === "cap")
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m3 9 9-4 9 4-9 4-9-4Z" />
        <path d="M7 11.5V16c2.8 2.2 7.2 2.2 10 0v-4.5M21 10v5" />
        <circle cx="21" cy="17" r="1" />
      </svg>
    );
  if (type === "book")
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
        <path d="M6 6h10M6 10h10" />
      </svg>
    );
  if (type === "people")
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c.4-3.4 2.4-5.3 6-5.3s5.6 1.9 6 5.3M16 10c2.4-.1 4 1.3 4.5 3.8M16.5 15.4c2.8.3 4.2 1.8 4.5 4.6" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="3" />
      <path d="M8.5 12.5 7 21l5-2.5 5 2.5-1.5-8.5" />
      <path d="m9.5 8-2-1.5.8-2.4 2.4-.3L12 2l1.3 1.8 2.4.3.8 2.4-2 1.5" />
    </svg>
  );
}

export function DoctorSection() {
  return (
    <section className={`section doctor-section ${styles.doctorSection}`} id="doctor">
      <div className="shell doctor-layout">
        <div className="doctor-photo">
          <span>
            <span className="green-dot"></span>Available Today
          </span>
          <img src="/assets/meet_doctor.webp" srcSet="/assets/meet_doctor-600.webp 600w, /assets/meet_doctor.webp 1200w" sizes="(max-width: 700px) 100vw, 50vw" loading="lazy" decoding="async" width={1200} height={1800} alt="Dr. Amit N Solanki beside eye examination equipment" />
          <small>Director — Shanti EyeTech Eye Care &amp; Laser Hospital</small>
        </div>
        <div className="doctor-copy">
          <Eyebrow>DIRECTOR</Eyebrow>
          <h2>Dr. Amit N Solanki</h2>
          <h4>Director — Shanti EyeTech Eye Care &amp; Laser Hospital<br /><span style={{fontWeight: 400, fontSize: "0.9em"}}>MBBS, DOMS, DNB, FAECS</span></h4>
          <p>
            Practising ophthalmology since 2003 with a focus on cataract surgery, glaucoma management and refractive evaluation. He has presented scientific papers and participated as invited guest faculty at national and international ophthalmology congresses.
          </p>
          <ul>
            <li>Cataract, Glaucoma and Refractive Surgeon</li>
            <li>Former Senior Resident - Aravind Eye Hospital, Tamil Nadu</li>
          </ul>
          <div className="doctor-stats">
            <div>
              <DoctorStatIcon type="award" />
              <b>
                <CountUp value={20} suffix="+" /> Years
              </b>
              <span>Clinical Practice</span>
            </div>
            <div>
              <DoctorStatIcon type="book" />
              <b>
                <CountUp value={50} suffix="+" /> Papers
              </b>
              <span>Published Research</span>
            </div>
            <div>
              <DoctorStatIcon type="award" />
              <b>
                <CountUp value={15} suffix="+" /> Awards
              </b>
              <span>Awards &amp; Recognition</span>
            </div>
          </div>
          <div className="hero-buttons">
            <Link
              className="button green-button"
              href="/contact#contact-form"
              style={{ display: "flex", alignItems: "center", gap: "6px" }}
            >
              <svg className="doctor-action-icon" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="4" y="5" width="16" height="15" rx="2" />
                <path d="M8 3v4M16 3v4M4 10h16" />
              </svg>
              Book Consultation <ArrowRight size={18} />
            </Link>
            <Link className="button button-outline" href="/doctors#doctor-banner">
              View Full Profile
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}