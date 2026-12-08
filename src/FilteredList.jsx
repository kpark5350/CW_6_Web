import React, { Component } from 'react';
import { DropdownButton, MenuItem } from 'react-bootstrap';
import List from './List';

class FilteredList extends Component {
    state = {
        search: '',
        type: 'All'
    };

    onSearchChange = event => {
        this.setState({
            search: event.target.value
        });
    };

    onTypeChange = type => {
        this.setState({ type });
    };

    filterItem = item => {
        const searchMatches = item.name.toLowerCase()
            .includes(this.state.search.toLowerCase());

        const typeMatches = this.state.type === 'All' ||
            item.type === this.state.type;

        return searchMatches && typeMatches;
    };

    render() {
        const items = this.props.items.filter(this.filterItem);

        return (
            <div className="section">
                <h2>Fruit and Vegetables</h2>

                <div className="filter-controls">
                    <label htmlFor="search">Search</label>

                    <input
                        id="search"
                        type="text"
                        placeholder="Search by name..."
                        value={this.state.search}
                        onChange={this.onSearchChange}
                    />

                    <label htmlFor="type-filter">Category</label>

                    <DropdownButton
                        id="type-filter"
                        title={this.state.type === 'Vegetable'
                            ? 'Vegetables'
                            : this.state.type}
                        onSelect={this.onTypeChange}
                    >
                        <MenuItem eventKey="Fruit">Fruit</MenuItem>
                        <MenuItem eventKey="Vegetable">Vegetables</MenuItem>
                        <MenuItem eventKey="All">All</MenuItem>
                    </DropdownButton>
                </div>

                <p className="result-count" aria-live="polite">
                    {items.length} items found
                </p>

                {items.length > 0 ? (
                    <List items={items} />
                ) : (
                    <p>No items found.</p>
                )}
            </div>
        );
    }
}

export default FilteredList;