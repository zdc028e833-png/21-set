import './App.css'
import MyGirl from './components/text-comp/My-girl'
import { useState } from 'react';


import {Flower2} from 'lucide-react';
import FlowerGarden from "./components/flowers-comp/FlowerGarden.tsx";

function App() {
    const [currentView, setCurrentView] = useState<'intro' | 'garden'>('intro');

    const showGarden = () => {
        setCurrentView('garden');
    };

    const showIntro = () => {
        setCurrentView('intro');
    };

    if (currentView === 'garden') {
        return <FlowerGarden onBack={showIntro} />;
    }

    return (
        <div className="app">
            <div className="app-background">
                <div className="floating-hearts">
                    {Array.from({ length: 8 }, (_, i) => (
                        <Flower2
                            key={i}
                            className={`floating-heart heart-${i + 1}`}
                            size={20}
                            fill="#ffb6c1"
                            color="#ffb6c1"
                        />
                    ))}
                </div>
            </div>

            <header className="app-header">
                <div className="header-content">
                    <div className="logo-container">
                        <Flower2 size={40} fill="#ffd700" color="#ffd700" />
                        <h1>Para mi persona especial</h1>
                    </div>
                    <div className="date-display">
                        {new Date().toLocaleDateString('es-ES', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}
                    </div>
                </div>
            </header>

            <main className="app-main">
                <MyGirl onComplete={showGarden} />
            </main>

            <footer className="app-footer">
                <p className="instruction-text">
                    👆 Dale a la flechita uwu
                </p>
                <div className="signature">
                    <small>💕 💕</small>
                </div>
            </footer>
        </div>
    );
}

export default App;