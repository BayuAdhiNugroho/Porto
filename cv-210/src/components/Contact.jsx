function Contact({ data }) {
  return (
    <div className="card">
      <h2 className="section-title">Contact</h2>

      <div className="contact-container">
        <div className="contact-item">
          <div className="contact-icon">✉️</div>
          <div className="contact-info">
            <span className="contact-label">Email</span>
            <span className="contact-value">
              <a href={`mailto:${data.email}`}>{data.email}</a>
            </span>
          </div>
        </div>

        <div className="contact-item">
          <div className="contact-icon">📞</div>
          <div className="contact-info">
            <span className="contact-label">No HP</span>
            <span className="contact-value">{data.phone}</span>
          </div>
        </div>

        {data.instagram && (
          <div className="contact-item">
            <div className="contact-icon">📷</div>
            <div className="contact-info">
              <span className="contact-label">Instagram</span>
              <span className="contact-value">
                <a href={data.instagram} target="_blank" rel="noreferrer">{data.instagram}</a>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Contact;
