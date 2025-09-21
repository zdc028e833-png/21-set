"use client"

import { useState, useEffect, useRef } from "react"
import "./FlowerGarden.css"

interface FlowerGardenProps {
    onBack: () => void
}

function FlowerGarden({ onBack }: FlowerGardenProps) {
    const [showFlowers, setShowFlowers] = useState(false)
    const [audioStarted, setAudioStarted] = useState(false)
    const [showPlayButton, setShowPlayButton] = useState(false) // Start with false to attempt autoplay first
    const [volume, setVolume] = useState(1.0)
    const audioRef = useRef<HTMLAudioElement | null>(null)
    const [currentDate] = useState(
        new Date().toLocaleDateString("es-ES", {
            day: "numeric",
            month: "long",
            year: "numeric",
        }),
    )

    useEffect(() => {
        // Crear el elemento de audio
        audioRef.current = new Audio("/music.mp3")
        if (audioRef.current) {
            audioRef.current.loop = true
            audioRef.current.volume = 1.0 // Volumen al máximo
            audioRef.current.preload = "auto" // Precargar el audio

            audioRef.current.onerror = () => {
                console.log("Audio file not found - trying alternative")
                setShowPlayButton(false)
            }

            // Evento para confirmar que está cargado
            audioRef.current.onloadeddata = () => {
                console.log("Audio cargado correctamente")
                tryAutoplay()
            }

            setTimeout(() => {
                tryAutoplay()
            }, 500)
        }

        setTimeout(() => setShowFlowers(true), 500)

        return () => {
            if (audioRef.current) {
                audioRef.current.pause()
                audioRef.current = null
            }
        }
    }, [])

    const tryAutoplay = async () => {
        if (audioRef.current && !audioStarted) {
            try {
                audioRef.current.volume = 1.0
                await audioRef.current.play()
                setAudioStarted(true)
                setShowPlayButton(false)
                console.log("✅ Música iniciada automáticamente")
            } catch (error) {
                console.log("Autoplay blocked, showing play button")
                setShowPlayButton(true)
            }
        }
    }

    const startAudio = async () => {
        if (audioRef.current && !audioStarted) {
            try {
                // Asegurar que el volumen esté al máximo
                audioRef.current.volume = 1.0
                await audioRef.current.play()
                setAudioStarted(true)
                setShowPlayButton(false)

                // Verificar si realmente se está reproduciendo
                setTimeout(() => {
                    if (audioRef.current && !audioRef.current.paused) {
                        console.log("✅ Música reproduciéndose correctamente")
                    } else {
                        console.log("❌ La música no se está reproduciendo")
                    }
                }, 1000)
            } catch (error) {
                console.log("Error playing audio:", error)
                alert("No se pudo reproducir la música. Revisa el volumen de tu dispositivo 🔊")
                setTimeout(() => setShowPlayButton(false), 2000)
            }
        }
    }

    const toggleAudio = () => {
        if (audioRef.current) {
            if (audioRef.current.paused) {
                audioRef.current.play()
                setAudioStarted(true)
            } else {
                audioRef.current.pause()
                setAudioStarted(false)
            }
        }
    }

    const adjustVolume = (newVolume: number) => {
        setVolume(newVolume)
        if (audioRef.current) {
            audioRef.current.volume = newVolume
        }
    }

    const flowers = Array.from({ length: 12 }, (_, i) => (
        <div
            key={i}
            className={`flower flower-${i + 1} ${showFlowers ? "show" : ""}`}
            style={{
                animationDelay: `${i * 0.2}s`,
                left: `${10 + (i % 4) * 20}%`,
                top: `${20 + Math.floor(i / 4) * 25}%`,
            }}
        >
            🌻
        </div>
    ))

    return (
        <div className="flower-garden">
            <div className="garden-background">
                <div className="sun">☀️</div>
                <div className="clouds">
                    <div className="cloud cloud1">☁️</div>
                    <div className="cloud cloud2">☁️</div>
                    <div className="cloud cloud3">☁️</div>
                </div>
            </div>

            {/* Botón para iniciar la música - solo se muestra si el autoplay falló */}
            {showPlayButton && (
                <div className="audio-overlay">
                    <div className="audio-prompt">
                        <h3>🎵 ¿Quieres escuchar música romántica? 🎵</h3>
                        <p style={{ color: "#666", fontSize: "0.9rem", marginBottom: "1rem" }}>
                            📢 Asegúrate de que el volumen de tu dispositivo esté activado
                        </p>
                        <button onClick={startAudio} className="play-music-button">
                            🎶 ¡Sí, reproduce la música! 🎶
                        </button>
                        <button onClick={() => setShowPlayButton(false)} className="skip-music-button">
                            Continuar sin música
                        </button>
                    </div>
                </div>
            )}

            {/* Control de audio flotante con volumen */}
            {audioStarted && (
                <div className="audio-controls">
                    <button onClick={toggleAudio} className="audio-control">
                        {audioRef.current?.paused ? "▶️" : "⏸️"}
                    </button>
                    <div className="volume-control">
                        <span>🔊</span>
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.1"
                            value={volume}
                            onChange={(e) => adjustVolume(Number.parseFloat(e.target.value))}
                            className="volume-slider"
                        />
                    </div>
                </div>
            )}

            <div className="garden-content">
                <div className="main-message">
                    <h1 className="garden-title">🌻 Tus Florecitas Amarillas 🌻</h1>
                    <p className="garden-subtitle">Para ti Nayeli en este hermoso {currentDate}</p>
                    <div className="special-date">21 de Septiembre</div>
                </div>

                <div className="flowers-container">{flowers}</div>

                <div className="love-message">
                    <div className="message-card">
                        <h3>💛 Mi LUZ 💛</h3>
                        <p>
                            Hoy quiero regalarte estas flores amarillas,
                            <br/>
                            porque eres esa persona especial que me trae alegría.
                            <br/>
                            Desde un "buenos días" hasta un "buenas noches",
                            <br/>
                            siempre logras cambiar mi día 🌞
                            <br/>
                            Gracias por ser esa persona especial 💛
                        </p>

                        <div className="signature">✨ Por siempre tuyo, Amor47 ✨</div>
                    </div>
                </div>

                <button onClick={onBack} className="back-button">
                    🏠 Volver
                </button>
            </div>

            <div className="sparkles">
                {Array.from({ length: 20 }, (_, i) => (
                    <div
                        key={i}
                        className="sparkle"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 3}s`,
                        }}
                    >
                        ✨
                    </div>
                ))}
            </div>
        </div>
    )
}

export default FlowerGarden
