import { useState, useEffect } from 'react';
import './my-girl.css';

interface MyGirlProps {
    onComplete: () => void;
}

function MyGirl({ onComplete }: MyGirlProps) {
    const frases: string[] = [
        "Hola mi Luz bonita, se que no nos podemos ver hoy...",
        "y esta distancia es complicada...",
        "pero no dejaría que pase este día...",
        "sin darte tus florecitas amarillas por lo menos virtual...",
    ];

    const [count, setCount] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const [showText, setShowText] = useState(true);

    useEffect(() => {
        setIsAnimating(true);
        const timer = setTimeout(() => setIsAnimating(false), 500);
        return () => clearTimeout(timer);
    }, [count]);

    const handleClick = () => {
        if (count >= frases.length - 1) {
            setShowText(false);
            setTimeout(() => {
                onComplete();
            }, 1000);
        } else {
            setCount(count + 1);
        }
    };

    return (
        <div className="mygirl-container">
            <div className="message-container">
                <div className={`message-text ${isAnimating ? 'fade-in' : ''} ${!showText ? 'fade-out' : ''}`}>
                    <h2>{frases[count]}</h2>
                </div>

                <div className="progress-bar">
                    <div
                        className="progress-fill"
                        style={{ width: `${((count + 1) / frases.length) * 100}%` }}
                    ></div>
                </div>

                <div className="button-container">
                    <button
                        onClick={handleClick}
                        className="continue-button"
                    >
                        {count >= frases.length - 1 ? '💐' : '→'}
                    </button>
                </div>
            </div>

            <div className="hearts-animation">
                <div className="heart heart1">💛</div>
                <div className="heart heart2">💛</div>
                <div className="heart heart3">💛</div>
            </div>
        </div>
    );
}

export default MyGirl;