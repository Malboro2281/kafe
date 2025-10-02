import React from 'react';
import "./CoffeeCard.css"


function CoffeeCard({ name, type, description, nowosc }) {
    return (
        <div className="coffee-card">
          <div className='coffeeCard'>
            <h2>{name}</h2>
            <p>{description}</p>
            <p>{nowosc}</p>
            
            </div>
        </div>
    );
}

export default CoffeeCard;