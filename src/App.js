import React, { useState } from "react";

export default function App() {
    const [count, setCount] = useState(0);

    return React.createElement(
        'div',
        { style: { textAlign: "center", marginTop: "50px" } },
        React.createElement('h1', null, 'React Counter Example'),
        React.createElement('p', null, `Current Count: ${count}`),
        React.createElement(
            'button',
            {
                onClick: () => setCount(count + 1),
                style: { marginRight: "10px", padding: "10px 20px" }
            },
            'Increment'
        ),
        React.createElement(
            'button',
            {
                onClick: () => setCount(count - 1),
                style: { padding: "10px 20px" }
            },
            'Decrement'
        )
    );
}
