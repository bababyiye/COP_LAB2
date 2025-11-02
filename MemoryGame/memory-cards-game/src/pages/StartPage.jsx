import React from 'react';

const StartPage = ({ onGameStart }) => {
    return (
        <div>
            <h1>Парні Картки</h1>
            <p>Знайдіть усі пари, щоб перемогти!</p>
            <button onClick={onGameStart}>Почати гру</button>
        </div>
    );
};

export default StartPage;