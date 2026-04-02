import React, { useState, useRef } from 'react';
import { Send, Loader2, CheckCircle } from 'lucide-react';

const LIMITS = {
  fullName: 50,
  email: 50,
  subject: 100,
  message: 500,
};

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const isOverLimit = (value: string, limit: number) => value.length > limit;

  const isFormInvalid =
    !formData.fullName || 
    !formData.email || 
    !formData.subject || 
    !formData.message ||
    isOverLimit(formData.fullName, LIMITS.fullName) ||
    isOverLimit(formData.email, LIMITS.email) ||
    isOverLimit(formData.subject, LIMITS.subject) ||
    isOverLimit(formData.message, LIMITS.message);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormInvalid) return;

    setIsSubmitting(true);
    setError(null);

    // Simulated API call / EmailJS integration
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      setIsSubmitted(true);
      setFormData({
        fullName: '',
        email: '',
        subject: '',
        message: ''
      });
      
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    } catch (err) {
      setError('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      label: 'Email',
      value: 'ankitshrivastava.ca@gmail.com',
      href: 'mailto:ankitshrivastava.ca@gmail.com',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      )
    },
    {
      label: 'Phone',
      value: '+91 7828021022',
      href: 'tel:+917828021022',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      )
    },
    {
      label: 'Location',
      value: 'Indore, Madhya Pradesh, India',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      )
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/caankitshrivastava',
      href: 'https://linkedin.com/in/caankitshrivastava',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      )
    }
  ];

  return (
    <section className="contact" id="contact" aria-label="Contact section">
      <div className="container">
        <div className="contact-container">
          <div className="contact-info fade-in">
            <p className="section-label">Get In Touch</p>
            <h2 className="section-heading">Let's Connect</h2>
            {contactInfo.map((item, index) => (
              <div key={index} className="contact-item">
                <div className="contact-icon">{item.icon}</div>
                <div>
                  <p className="contact-label">{item.label}</p>
                  <p className="contact-value">
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <form className="contact-form fade-in" id="contactForm" noValidate onSubmit={handleSubmit} ref={formRef}>
            {error && <div className="error-text" style={{ marginBottom: '20px', fontSize: '14px' }}>{error}</div>}
            
            <div className="form-row">
              <div className="form-group">
                <div className="form-label-row">
                  <label htmlFor="fullName" className="form-label">Full Name</label>
                  <span className={`char-count ${formData.fullName.length > LIMITS.fullName ? 'limit-reached' : ''}`}>
                    {formData.fullName.length}/{LIMITS.fullName}
                  </span>
                </div>
                <input 
                  type="text" id="fullName" name="fullName" className={`form-input ${formData.fullName.length > LIMITS.fullName ? 'invalid' : ''}`} 
                  placeholder="Your full name" required aria-required="true" 
                  value={formData.fullName} onChange={handleChange} disabled={isSubmitting}
                />
                {formData.fullName.length > LIMITS.fullName && <span className="error-text">Name is too long.</span>}
              </div>
              <div className="form-group">
                <div className="form-label-row">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <span className={`char-count ${formData.email.length > LIMITS.email ? 'limit-reached' : ''}`}>
                    {formData.email.length}/{LIMITS.email}
                  </span>
                </div>
                <input 
                  type="email" id="email" name="email" className={`form-input ${formData.email.length > LIMITS.email ? 'invalid' : ''}`} 
                  placeholder="your@email.com" required aria-required="true" 
                  value={formData.email} onChange={handleChange} disabled={isSubmitting}
                />
                {formData.email.length > LIMITS.email && <span className="error-text">Email address is too long.</span>}
              </div>
            </div>
            
            <div className="form-group" style={{ marginBottom: '20px' }}>
              <div className="form-label-row">
                <label htmlFor="subject" className="form-label">Subject</label>
                <span className={`char-count ${formData.subject.length > LIMITS.subject ? 'limit-reached' : ''}`}>
                  {formData.subject.length}/{LIMITS.subject}
                </span>
              </div>
              <select 
                id="subject" name="subject" className={`form-select ${formData.subject.length > LIMITS.subject ? 'invalid' : ''}`} 
                required aria-required="true" value={formData.subject} onChange={handleChange} disabled={isSubmitting}
              >
                <option value="">Select a subject</option>
                <option value="general">General Inquiry</option>
                <option value="audit">Audit & Assurance</option>
                <option value="taxation">Taxation</option>
                <option value="reporting">Financial Reporting</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div className="form-group" style={{ marginBottom: '24px' }}>
              <div className="form-label-row">
                <label htmlFor="message" className="form-label">Message</label>
                <span className={`char-count ${formData.message.length > LIMITS.message ? 'limit-reached' : ''}`}>
                  {formData.message.length}/{LIMITS.message}
                </span>
              </div>
              <textarea 
                id="message" name="message" className={`form-textarea ${formData.message.length > LIMITS.message ? 'invalid' : ''}`} 
                placeholder="How can I help you?" required aria-required="true" 
                value={formData.message} onChange={handleChange} disabled={isSubmitting}
              ></textarea>
              {formData.message.length > LIMITS.message && <span className="error-text">Message is too long.</span>}
            </div>
            
            <button 
              type="submit" 
              className="form-submit" 
              disabled={isSubmitting || isSubmitted || isFormInvalid}
              style={{
                backgroundColor: isSubmitted ? '#10b981' : undefined,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Sending...
                </>
              ) : isSubmitted ? (
                <>
                  <CheckCircle size={18} />
                  Sent Successfully!
                </>
              ) : (
                <>
                  <Send size={18} />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
      
      {/* Toast Notification for quick mobile feedback */}
      <div className={`toast ${isSubmitted ? 'show' : ''}`} id="toast" style={{ backgroundColor: '#10b981' }}>
        Message sent successfully!
      </div>
    </section>
  );
};

export default Contact;
