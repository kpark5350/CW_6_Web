import React, { Component } from 'react';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';
import './App.css';

const produce = [
    { name: 'Apple', type: 'Fruit' },
    { name: 'Banana', type: 'Fruit' },
    { name: 'Orange', type: 'Fruit' },
    { name: 'Grapes', type: 'Fruit' },
    { name: 'Strawberry', type: 'Fruit' },
    { name: 'Carrot', type: 'Vegetable' },
    { name: 'Broccoli', type: 'Vegetable' },
    { name: 'Potato', type: 'Vegetable' },
    { name: 'Cucumber', type: 'Vegetable' },
    { name: 'Lettuce', type: 'Vegetable' }
];

class App extends Component {
    render() {
        return (
            <div className="app">
                <header>
                    <h1>CW-06: React</h1>
                    <p>JavaScript and React Components</p>
                </header>

                <HelloWorld />
                <Counter />
                <FilteredList items={produce} />

                <footer>
                    <p>Web Programming - CW 06</p>
                </footer>
            </div>
        );
    }
}

export default App;