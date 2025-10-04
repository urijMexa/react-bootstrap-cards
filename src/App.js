import React from 'react';
import Card from './Card';

function App() {
    return (
        <div className="container d-flex justify-content-center align-items-center vh-100">
            <Card image="https://via.placeholder.com/286x180.png?text=Image+cap">
                <h5 className="card-title">Card title</h5>
                <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                <a href="#/" className="btn btn-primary">Go somewhere</a>
            </Card>
            <Card>
                <div className="card-body">
                    <h5 className="card-title">Special title treatment</h5>
                    <p className="card-text">With supporting text below as a natural lead-in to additional content.</p>
                    <a href="#/" className="btn btn-primary">Go somewhere</a>
                </div>
            </Card>
        </div>
    );
}

export default App;
