import { useEffect, useRef } from 'react'

const StarsBackground = () => {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (video) {
      // Garantir que o vídeo esteja tocando
      video.play().catch(error => {
        console.log('Erro ao reproduzir vídeo:', error)
      })
    }
  }, [])

  return (
    <>
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      >
        <source
          src="https://vonlcjgnemxrhbvqknsr.supabase.co/storage/v1/object/public/Midias/wallpaper%20galaxia.mp4"
          type="video/mp4"
        />
      </video>
      {/* Overlay escuro para melhorar legibilidade do conteúdo */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.3)',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />
    </>
  )
}

export default StarsBackground

