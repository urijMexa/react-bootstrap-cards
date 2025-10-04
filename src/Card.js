import React from 'react';

function Card(props) {
    return (
        <div className="card" style={{ width: '18rem', margin: '1rem' }}>
            {props.image && <img src={props.image} className="card-img-top" alt="card cap" />}
            <div className="card-body">
                {props.children}
            </div>
        </div>
    );
}

export default Card;
