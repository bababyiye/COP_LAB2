import { useState, useEffect } from 'react';
import { generateShuffledCards } from '../utils/cardUtils';

export const useMemoryGame = (onGameWon) => {
    // --- Стан гри ---
    const [cards, setCards] = useState([]);
    const [flippedCards, setFlippedCards] = useState([]); // Масив індексів відкритих карток
    const [moves, setMoves] = useState(0);
    const [isChecking, setIsChecking] = useState(false); // Прапорець, щоб блокувати кліки під час перевірки

    // --- Логіка гри ---
    // Починаємо нову гру
    const startGame = () => {
        setCards(generateShuffledCards());
        setFlippedCards([]);
        setMoves(0);
    };

    // Обробник кліку по картці
    const handleCardClick = (cardIndex) => {
        // Ігноруємо клік, якщо йде перевірка, картка вже відкрита або знайдена
        if (isChecking || cards[cardIndex].isFlipped || cards[cardIndex].isMatched) {
            return;
        }

        // Відкриваємо картку
        const newCards = [...cards];
        newCards[cardIndex].isFlipped = true;
        setCards(newCards);
        setFlippedCards([...flippedCards, cardIndex]);
    };

    // Перевірка на збіг (викликається, коли відкрито дві картки)
    useEffect(() => {
        if (flippedCards.length === 2) {
            setIsChecking(true); // Блокуємо поле
            setMoves(moves + 1);

            const [firstIndex, secondIndex] = flippedCards;
            const firstCard = cards[firstIndex];
            const secondCard = cards[secondIndex];

            setTimeout(() => {
                if (firstCard.face === secondCard.face) {
                    // Якщо пара збіглася
                    setCards(prevCards => prevCards.map(card =>
                        card.face === firstCard.face ? { ...card, isMatched: true } : card
                    ));
                } else {
                    // Якщо пара не збіглася
                    setCards(prevCards => prevCards.map((card, index) =>
                        index === firstIndex || index === secondIndex ? { ...card, isFlipped: false } : card
                    ));
                }
                setFlippedCards([]); // Очищуємо відкриті картки
                setIsChecking(false); // Розблоковуємо поле
            }, 1000); // Затримка 1 секунда
        }
    }, [flippedCards, cards]);

    // Перевірка на перемогу
    useEffect(() => {
        if (cards.length > 0 && cards.every(card => card.isMatched)) {
            onGameWon(); // Викликаємо функцію, коли всі пари знайдені
        }
    }, [cards, onGameWon]);

    return { cards, moves, startGame, handleCardClick };
};