function Profile({ data }) {
  return (
    <div className="card profile-card">
      <div className="profile-header-bg"></div>
      <div className="profile-content-wrapper">
        <div className="profile-photo-container">
          <img 
            src={data.photo_url} 
            alt="Foto Mahasiswa"
            className="profile-photo"
          />
          <div className="profile-status">
            <span className="status-dot"></span>
            <span className="status-text">Available</span>
          </div>
        </div>
        
        <div className="profile-info-main">
          <h1 className="profile-name">{data.full_name}</h1>
          <p className="profile-headline">{data.headline}</p>
        </div>

        <div className="profile-details-grid">
          <div className="detail-item">
            <span className="detail-icon">🎓</span>
            <div className="detail-content">
              <span className="detail-label">NIM</span>
              <span className="detail-value">{data.nim}</span>
            </div>
          </div>
          
          <div className="detail-item">
            <span className="detail-icon">📚</span>
            <div className="detail-content">
              <span className="detail-label">Program Studi</span>
              <span className="detail-value">{data.prodi}</span>
            </div>
          </div>
          
          <div className="detail-item">
            <span className="detail-icon">📅</span>
            <div className="detail-content">
              <span className="detail-label">Angkatan</span>
              <span className="detail-value">{data.angkatan}</span>
            </div>
          </div>
          
          <div className="detail-item">
            <span className="detail-icon">📍</span>
            <div className="detail-content">
              <span className="detail-label">Lokasi</span>
              <span className="detail-value">{data.location}</span>
            </div>
          </div>
        </div>

        <div className="profile-bio">
          <h3 className="bio-title">Tentang Saya</h3>
          <p className="bio-text">{data.short_bio}</p>
        </div>
      </div>
    </div>
  );
}

export default Profile;
