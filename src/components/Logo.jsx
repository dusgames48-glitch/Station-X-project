import './Logo.css'

const Logo = ({ className = '', showText = false, size = 'default' }) => {
  const logoUrl = 'https://vonlcjgnemxrhbvqknsr.supabase.co/storage/v1/object/public/Midias/logo_station_X-removebg-preview.png'
  
  return (
    <div className={`logo-container logo-${size} ${className}`}>
      <img
        src={logoUrl}
        alt="Station X Logo"
        className="logo-image"
      />
      {showText && (
        <div className="logo-text">StationX</div>
      )}
    </div>
  )
}

export default Logo

