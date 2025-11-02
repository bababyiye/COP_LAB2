import React, { useEffect } from 'react';
import Board from '../components/Board/Board';
import { useMemoryGame } from '../hooks/useMemoryGame'; // 1. Імпортуємо хук

const GamePage = ({ onGameEnd }) => {
    // 2. Використовуємо хук, передаючи йому функцію для перемоги
    const { cards, moves, startGame, handleCardClick } = useMemoryGame(onGameEnd);

    // 3. Починаємо гру, коли компонент завантажується
    useEffect(() => {
        startGame();
    }, []);

    return (
        <div>
            <h2>Знайдіть пари!</h2>
            <p>Ходів зроблено: {moves}</p>
            <Board cards={cards} onCardClick={handleCardClick} />
        </div>
    );
};

export default GamePage;