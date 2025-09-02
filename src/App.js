import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [items, setItems] = useState(['Apple', 'Banana', 'Orange']);
  const [isVisible, setIsVisible] = useState(true);
  const [selectedOption, setSelectedOption] = useState('');

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  const addItem = () => {
    if (name.trim()) {
      setItems([...items, name.trim()]);
      setName('');
    }
  };

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const toggleVisibility = () => setIsVisible(!isVisible);

  return (
    <div className="App" id="main-app-container">
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }} id="content-wrapper">
        <h1 style={{ textAlign: 'center', color: '#333', marginBottom: '30px' }} id="page-title">Test Page</h1>
        
        {/* Counter Section */}
        <section style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }} id="counter-section">
          <h2 style={{ fontSize: '20px', marginBottom: '15px' }} id="counter-section-title">Counter</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }} id="counter-controls">
            <button 
              onClick={decrement}
              style={{ padding: '10px 15px', backgroundColor: '#ff4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              data-testid="decrement-btn"
              id="counter-decrement-button"
            >
              -
            </button>
            <span 
              style={{ fontSize: '24px', fontFamily: 'monospace', minWidth: '40px', textAlign: 'center' }}
              data-testid="counter-value"
              id="counter-display-value"
            >
              {count}
            </span>
            <button 
              onClick={increment}
              style={{ padding: '10px 15px', backgroundColor: '#44aa44', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              data-testid="increment-btn"
              id="counter-increment-button"
            >
              +
            </button>
            <button 
              onClick={reset}
              style={{ padding: '10px 15px', backgroundColor: '#666', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              data-testid="reset-btn"
              id="counter-reset-button"
            >
              Reset
            </button>
          </div>
        </section>

        {/* Form Section */}
        <section style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }} id="add-item-section">
          <h2 style={{ fontSize: '20px', marginBottom: '15px' }} id="add-item-section-title">Add Item</h2>
          <div style={{ display: 'flex', gap: '10px' }} id="add-item-form">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter item name"
              style={{ flex: 1, padding: '10px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '14px' }}
              data-testid="item-input"
              id="item-name-input"
            />
            <button
              onClick={addItem}
              style={{ padding: '10px 15px', backgroundColor: '#4444ff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              data-testid="add-item-btn"
              id="add-item-submit-button"
            >
              Add
            </button>
          </div>
        </section>

        {/* List Section */}
        <section style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }} id="items-list-section">
          <h2 style={{ fontSize: '20px', marginBottom: '15px' }} id="items-list-section-title">Items List</h2>
          <ul style={{ listStyle: 'none', padding: 0 }} data-testid="items-list" id="items-display-list">
            {items.map((item, index) => (
              <li 
                key={index} 
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', backgroundColor: '#f5f5f5', marginBottom: '5px', borderRadius: '4px' }}
                data-testid={`item-${index}`}
                id={`list-item-${index}`}
              >
                <span id={`item-text-${index}`}>{item}</span>
                <button
                  onClick={() => removeItem(index)}
                  style={{ padding: '5px 10px', backgroundColor: '#ff6666', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                  data-testid={`remove-item-${index}`}
                  id={`remove-item-button-${index}`}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* Toggle Section */}
        <section style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }} id="visibility-toggle-section">
          <h2 style={{ fontSize: '20px', marginBottom: '15px' }} id="visibility-toggle-section-title">Visibility Toggle</h2>
          <button
            onClick={toggleVisibility}
            style={{ padding: '10px 15px', backgroundColor: '#aa44aa', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginBottom: '15px' }}
            data-testid="toggle-btn"
            id="visibility-toggle-button"
          >
            Toggle Content
          </button>
          {isVisible && (
            <div 
              style={{ padding: '15px', backgroundColor: '#e8f4fd', borderRadius: '4px' }}
              data-testid="toggle-content"
              id="toggleable-content-box"
            >
              This content can be toggled on and off!
            </div>
          )}
        </section>

        {/* Select Section */}
        <section style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }} id="select-option-section">
          <h2 style={{ fontSize: '20px', marginBottom: '15px' }} id="select-option-section-title">Select Option</h2>
          <select
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
            style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '14px', minWidth: '200px' }}
            data-testid="option-select"
            id="dropdown-option-selector"
          >
            <option value="" id="option-placeholder">Select an option</option>
            <option value="option1" id="dropdown-option-1">Option 1</option>
            <option value="option2" id="dropdown-option-2">Option 2</option>
            <option value="option3" id="dropdown-option-3">Option 3</option>
          </select>
          {selectedOption && (
            <p 
              style={{ marginTop: '10px', color: '#666' }}
              data-testid="selected-option"
              id="selected-option-display"
            >
              You selected: {selectedOption}
            </p>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;