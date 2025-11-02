import React from 'react';
import Card from '../Card/Card';
import styles from './Board.module.css';

const Board = ({ cards, onCardClick }) => {
    return (

        <div className={styles.board}>
            {cards.map((card, index) => (
                <Card
                    key={card.id}
                    face={card.face}
                    isFlipped={card.isFlipped || card.isMatched}
                    onClick={() => onCardClick(index)}
                />
            ))}
        </div>
    );
};

export default Board;