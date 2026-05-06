import React, { useState, useEffect, useRef } from 'react';

const ApplicationForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name_email: '',
    timezone: '',
    social_media: '',
    years_experience: '',
    work_experience: '',
    technical_projects: '',
    work_links: '',
    ai_native: '',
    financial_markets: '',
    stand_out: '',
    why_work_with_us: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDraftToast, setShowDraftToast] = useState(false);
  const [showErrorToast, setShowErrorToast] = useState(false);
  const [progress, setProgress] = useState(0);

  const formRef = useRef(null);
  const firstErrorRef = useRef(null);

  // Load draft
  useEffect(() => {
    const saved = localStorage.getItem('ai-dev-role-draft');
    if (saved) {
      try {
        setFormData(JSON.parse(saved));
      } catch (e) {
        console.error('Error parsing draft:', e);
      }
    }
  }, []);

  // Recalculate progress and save draft
  useEffect(() => {
    const requiredFields = [
      'name_email', 'timezone', 'social_media', 'years_experience',
      'work_experience', 'technical_projects', 'work_links',
      'ai_native', 'financial_markets', 'stand_out', 'why_work_with_us'
    ];
    
    const filledCount = requiredFields.filter(field => {
      const val = formData[field];
      return typeof val === 'string' ? val.trim() !== '' : !!val;
    }).length;

    setProgress(Math.round((filledCount / requiredFields.length) * 100));

    localStorage.setItem('ai-dev-role-draft', JSON.stringify(formData));
    
    setShowDraftToast(true);
    const timer = setTimeout(() => setShowDraftToast(false), 1500);
    return () => clearTimeout(timer);
  }, [formData]);

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      if (!formData[key] || (typeof formData[key] === 'string' && formData[key].trim() === '')) {
        newErrors[key] = 'This field is required.';
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      // Scroll to first error
      const firstError = Object.keys(errors)[0];
      const element = document.getElementsByName(firstError)[0];
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('http://localhost:5000/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        localStorage.removeItem('ai-dev-role-draft');
        onSuccess();
      } else {
        throw new Error('Submission failed');
      }
    } catch (err) {
      console.error(err);
      setShowErrorToast(true);
      setTimeout(() => setShowErrorToast(false), 4000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ position: 'relative' }}>
      <div className="draft-indicator" style={{ opacity: showDraftToast ? 1 : 0 }}>
        Draft saved
      </div>

      <div className="progress-container">
        <div className="progress-label">{progress}% complete</div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <div className="card" style={{ animationDelay: '0.1s' }}>
        <h2 className="form-heading">Your Application</h2>
        <div className="form-subheading">All fields are required.</div>

        <form onSubmit={handleSubmit} ref={formRef}>
          {/* FIELD 1 */}
          <div className="field-wrapper">
            <label>Name & Email *</label>
            <input 
              name="name_email"
              type="text"
              placeholder="Your answer"
              value={formData.name_email}
              onChange={(e) => handleChange('name_email', e.target.value)}
              className={errors.name_email ? 'error' : ''}
            />
            {errors.name_email && <div className="error-message visible">{errors.name_email}</div>}
          </div>

          {/* FIELD 2 */}
          <div className="field-wrapper">
            <label>Time Zone *</label>
            <input 
              name="timezone"
              type="text"
              placeholder="Your answer"
              value={formData.timezone}
              onChange={(e) => handleChange('timezone', e.target.value)}
              className={errors.timezone ? 'error' : ''}
            />
            {errors.timezone && <div className="error-message visible">{errors.timezone}</div>}
          </div>

          {/* FIELD 3 */}
          <div className="field-wrapper">
            <label>Please link any social media relevant to application (X, LinkedIn, etc.) *</label>
            <input 
              name="social_media"
              type="text"
              placeholder="Your answer"
              value={formData.social_media}
              onChange={(e) => handleChange('social_media', e.target.value)}
              className={errors.social_media ? 'error' : ''}
            />
            {errors.social_media && <div className="error-message visible">{errors.social_media}</div>}
          </div>

          <div className="divider"></div>

          {/* FIELD 4 */}
          <div className="field-wrapper">
            <label>How many years of coding/dev/technical expertise do you have? *</label>
            <input 
              name="years_experience"
              type="text"
              placeholder="Your answer"
              value={formData.years_experience}
              onChange={(e) => handleChange('years_experience', e.target.value)}
              className={errors.years_experience ? 'error' : ''}
            />
            {errors.years_experience && <div className="error-message visible">{errors.years_experience}</div>}
          </div>

          {/* FIELD 5 */}
          <div className="field-wrapper">
            <label>Please list any relevant work experience. *</label>
            <textarea 
              name="work_experience"
              placeholder="Your answer"
              value={formData.work_experience}
              onChange={(e) => handleChange('work_experience', e.target.value)}
              className={errors.work_experience ? 'error' : ''}
            />
            <span className="char-count">{formData.work_experience.length} characters</span>
            {errors.work_experience && <div className="error-message visible">{errors.work_experience}</div>}
          </div>

          {/* FIELD 6 */}
          <div className="field-wrapper">
            <label>Brief overview of technical projects you're proud of. *</label>
            <textarea 
              name="technical_projects"
              placeholder="Your answer"
              value={formData.technical_projects}
              onChange={(e) => handleChange('technical_projects', e.target.value)}
              className={errors.technical_projects ? 'error' : ''}
            />
            <span className="char-count">{formData.technical_projects.length} characters</span>
            {errors.technical_projects && <div className="error-message visible">{errors.technical_projects}</div>}
          </div>

          {/* FIELD 7 */}
          <div className="field-wrapper">
            <label>Links to your work *</label>
            <span className="sub-label">Github, apps, etc. (*if applicable*)</span>
            <textarea 
              name="work_links"
              placeholder="Your answer"
              value={formData.work_links}
              onChange={(e) => handleChange('work_links', e.target.value)}
              className={errors.work_links ? 'error' : ''}
            />
            <span className="char-count">{formData.work_links.length} characters</span>
            {errors.work_links && <div className="error-message visible">{errors.work_links}</div>}
          </div>

          <div className="divider"></div>

          {/* FIELD 8 */}
          <div className="field-wrapper">
            <label>Are you AI-native (basic workflows, familiar with latest tools) *</label>
            <div className="options-group">
              <div 
                className={`option-card ${formData.ai_native === 'Yes' ? 'selected' : ''}`}
                onClick={() => handleChange('ai_native', 'Yes')}
              >
                <div className="option-circle"></div>
                Yes
              </div>
              <div 
                className={`option-card ${formData.ai_native === 'No' ? 'selected' : ''}`}
                onClick={() => handleChange('ai_native', 'No')}
              >
                <div className="option-circle"></div>
                No
              </div>
            </div>
            {errors.ai_native && <div className="error-message visible">{errors.ai_native}</div>}
          </div>

          {/* FIELD 9 */}
          <div className="field-wrapper">
            <label>How familiar are you with financial markets? *</label>
            <span className="sub-label">This is a technical role, but a basic understanding of crypto and financial markets is preferred.</span>
            <textarea 
              name="financial_markets"
              placeholder="Your answer"
              value={formData.financial_markets}
              onChange={(e) => handleChange('financial_markets', e.target.value)}
              className={errors.financial_markets ? 'error' : ''}
            />
            <span className="char-count">{formData.financial_markets.length} characters</span>
            {errors.financial_markets && <div className="error-message visible">{errors.financial_markets}</div>}
          </div>

          {/* FIELD 10 */}
          <div className="field-wrapper">
            <label>What makes you stand out? *</label>
            <span className="sub-label">(This is your time to brag!)</span>
            <textarea 
              name="stand_out"
              placeholder="Your answer"
              value={formData.stand_out}
              onChange={(e) => handleChange('stand_out', e.target.value)}
              className={errors.stand_out ? 'error' : ''}
            />
            <span className="char-count">{formData.stand_out.length} characters</span>
            {errors.stand_out && <div className="error-message visible">{errors.stand_out}</div>}
          </div>

          {/* FIELD 11 */}
          <div className="field-wrapper">
            <label>Why do you want to work with us and why should we bring you on? *</label>
            <span className="sub-label">(the more detailed, the better)</span>
            <textarea 
              name="why_work_with_us"
              placeholder="Your answer"
              value={formData.why_work_with_us}
              onChange={(e) => handleChange('why_work_with_us', e.target.value)}
              className={errors.why_work_with_us ? 'error' : ''}
            />
            <span className="char-count">{formData.why_work_with_us.length} characters</span>
            {errors.why_work_with_us && <div className="error-message visible">{errors.why_work_with_us}</div>}
          </div>

          <div className="divider"></div>

          <button 
            type="submit" 
            className="btn-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      </div>

      {showErrorToast && (
        <div className="toast">
          Something went wrong. Please try again.
        </div>
      )}

      <style>{`
        .draft-indicator {
          position: absolute;
          top: -24px;
          right: 0;
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-dim);
          transition: opacity 0.5s ease;
        }
        .progress-container {
          margin-bottom: 12px;
        }
        .progress-label {
          text-align: right;
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-muted);
          margin-bottom: 6px;
        }
        .progress-track {
          width: 100%;
          height: 4px;
          background: var(--bg-card);
          border-radius: 2px;
          overflow: hidden;
        }
        .progress-fill {
          height: 100%;
          background: var(--accent);
          transition: width 0.3s ease;
        }
        .form-heading {
          font-family: var(--font-display);
          font-size: 26px;
          font-weight: 800;
          margin-bottom: 6px;
        }
        .form-subheading {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-muted);
          margin-bottom: 36px;
        }
        .toast {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 999;
          background: var(--bg-card);
          border: 1px solid var(--error);
          color: var(--text-primary);
          padding: 14px 20px;
          border-radius: 8px;
          font-family: var(--font-body);
          font-size: 14px;
          max-width: 320px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.4);
          animation: fadeInUp 0.3s ease;
        }
      `}</style>
    </div>
  );
};

export default ApplicationForm;
