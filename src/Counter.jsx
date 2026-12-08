import React, { Component } from 'react';

class Counter extends Component {
    state = {
        count: 0
    };

    increment = () => {
        this.setState(prevState => ({
            count: prevState.count + 1
        }));
    };

    render() {
        return (
            <div className="section">
                <h2>Counter</h2>
                <p className="count">Count: {this.state.count}</p>
                <button className="main-button" onClick={this.increment}>
                    Click Me
                </button>
            </div>
        );
    }
}

export default Counter;