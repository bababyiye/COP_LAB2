
const CARD_FACES = ['💀', '👻', '🎃', '👽', '👹', '🤡'];

/**
 * Генерує та перемішує масив карток для гри.
 */
export const generateShuffledCards = () => {
    // Створюємо пари
    const pairedCards = CARD_FACES.concat(CARD_FACES);

    // Перетворюємо на об'єкти
    const cardObjects = pairedCards.map((face, index) => ({
        id: index,
        face: face,
        isFlipped: false,
        isMatched: false,
    }));

    // Переміщення за допомогою алгоритму Фішера-Єйтса
    for (let i = cardObjects.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cardObjects[i], cardObjects[j]] = [cardObjects[j], cardObjects[i]];
    }

    return cardObjects;
};