import { useState } from 'react';
import { MapPin, Mail, Phone, Clock, CheckCircle2, Share2 } from 'lucide-react';
import { useStore } from '../context/useStore';
import { useReveal } from '../hooks/useReveal';
import './UtilityPages.css';

export default function Contact() {
  useReveal('contact');
  const { showToast } = useStore();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    organisation: '',
    enquiryType: 'General & Heritage Visit',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 12) {
      next.message = 'Please enter a message of at least 12 characters.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const foundErrors = validate();
    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    showToast('Message logged for Irinave Weavers');
    setForm({
      fullName: '',
      email: '',
      organisation: '',
      enquiryType: 'General & Heritage Visit',
      message: '',
    });
  };

  return (
    <div className="contact-page page-enter">
      {/* 1. CONTACT HERO */}
      <section className="editorial-page-hero surface-warm">
        <div className="container">
          <span className="eyebrow">Contact Us</span>
          <h1 className="display-xl" style={{ maxWidth: '820px' }}>
            Begin a Conversation with <em>Irinave Weavers.</em>
          </h1>
          {/* 2. INTRODUCTION */}
          <p className="lead-text" style={{ marginTop: '1.25rem', maxWidth: '680px' }}>
            We welcome inquiries from handloom patrons, textile researchers, design
            students, sustainable fashion houses, and visitors wishing to experience
            traditional weaving in Kannur district.
          </p>
        </div>
      </section>

      {/* 3 & 4. CONTACT INFORMATION + ENQUIRY FORM */}
      <section className="section-pad surface-cream">
        <div className="container contact-main-grid">
          {/* Contact Information */}
          <div className="contact-info-column reveal">
            <span className="eyebrow">01 / Direct Information</span>
            <h2 className="display-md">Society Correspondence</h2>
            <p className="body-text" style={{ marginTop: '0.75rem', marginBottom: '2rem' }}>
              To uphold factual accuracy, unverified telephone numbers, street addresses,
              and email IDs are clearly marked below until official society contact
              records are supplied.
            </p>

            <div className="contact-info-cards">
              <div className="c-info-item">
                <MapPin size={20} color="var(--maroon)" />
                <div>
                  <span className="mono-note">Society Location</span>
                  <p>
                    Irinav Weavers Indl. Co-op. Society Ltd.
                    <br />
                    X84C+W9F, Irinave – Pappinisseri Bypass Rd,
                    <br />
                    Irinave, Kannapuram, Kerala 670301
                  </p>
                </div>
              </div>

              <div className="c-info-item">
                <Phone size={20} color="var(--maroon)" />
                <div>
                  <span className="mono-note">Telephone / Office Desk</span>
                  <p>
                    <a href="tel:04972867341" style={{ fontWeight: 500, color: 'var(--maroon)' }}>
                      0497 286 7341
                    </a>
                  </p>
                </div>
              </div>

              <div className="c-info-item">
                <Mail size={20} color="var(--maroon)" />
                <div>
                  <span className="mono-note">Electronic Mail</span>
                  <p>[Official Society Email Address — Pending Verification]</p>
                </div>
              </div>

              <div className="c-info-item">
                <Clock size={20} color="var(--maroon)" />
                <div>
                  <span className="mono-note">Weaving Hall Hours</span>
                  <p>[Official Working Days &amp; Visitor Timings — Pending Verification]</p>
                </div>
              </div>
            </div>

            {/* 6. SOCIAL MEDIA LINKS */}
            <div className="contact-socials-block">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
                <Share2 size={16} color="var(--forest)" />
                <span className="mono-note">Community Channels</span>
              </div>
              <div className="contact-social-links">
                {['Instagram Archive', 'Facebook Page', 'YouTube Stories'].map((label) => (
                  <button
                    key={label}
                    type="button"
                    className="contact-social-chip"
                    onClick={() =>
                      showToast(`${label} handle pending official society verification`)
                    }
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="contact-form-column reveal reveal-delay-1">
            {submitted ? (
              <div className="contact-success-panel" role="status">
                <CheckCircle2 size={38} color="var(--forest)" />
                <h2 className="display-sm">Your Enquiry Has Been Recorded</h2>
                <p className="body-text">
                  Thank you for reaching out to Irinave Weavers. Your message has been
                  validated and saved in this frontend interface.
                </p>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setSubmitted(false)}
                >
                  Write Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form-box editorial-form" onSubmit={handleSubmit} noValidate>
                <span className="eyebrow">02 / Enquiry Form</span>
                <h2 className="display-sm" style={{ marginBottom: '0.5rem' }}>
                  Send a Message
                </h2>

                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="ct-name">Your Full Name *</label>
                    <input
                      id="ct-name"
                      type="text"
                      placeholder="Full name"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      aria-invalid={Boolean(errors.fullName)}
                    />
                    {errors.fullName && <span className="field-err">{errors.fullName}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="ct-email">Email Address *</label>
                    <input
                      id="ct-email"
                      type="email"
                      placeholder="name@domain.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <span className="field-err">{errors.email}</span>}
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="ct-org">Institution / Studio (Optional)</label>
                    <input
                      id="ct-org"
                      type="text"
                      placeholder="University, studio, or personal"
                      value={form.organisation}
                      onChange={(e) => setForm({ ...form, organisation: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="ct-type">Subject</label>
                    <select
                      id="ct-type"
                      value={form.enquiryType}
                      onChange={(e) => setForm({ ...form, enquiryType: e.target.value })}
                    >
                      <option>General &amp; Heritage Visit</option>
                      <option>Custom Yardage &amp; Wholesale</option>
                      <option>Academic / Documentary Research</option>
                      <option>Product Care &amp; Order Support</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="ct-msg">Your Message *</label>
                  <textarea
                    id="ct-msg"
                    rows={5}
                    placeholder="Tell us about your interest in Irinave Weavers..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && <span className="field-err">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                  Send Correspondence
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 5. LOCATION / MAP PLACEHOLDER */}
      <section className="section-pad-sm surface-light">
        <div className="container">
          <div className="map-placeholder-frame reveal">
            <div className="map-grid-art" aria-hidden="true">
              <div className="map-coord-ring" />
              <div className="map-pin-dot" />
            </div>
            <div className="map-placeholder-copy">
              <span className="archival-tag">Geographic Map Placeholder</span>
              <h3 className="display-md" style={{ marginTop: '0.75rem' }}>
                Irinave &bull; Kannur Handloom Belt, Northern Kerala
              </h3>
              <p className="body-text" style={{ marginTop: '0.6rem', maxWidth: '560px' }}>
                Situated near the Valapattanam–Pazhayangadi coastal corridor of Kannur
                district. An interactive map pin and verified driving directions from
                Kannur Railway Station &amp; Kannur International Airport will be embedded
                here upon confirmation of official society coordinates.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
