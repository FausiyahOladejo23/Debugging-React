import React, { useState } from "react";

function Counter({ initialCount }) {
    const [count, setCount] = useState(initialCount);

    return (
        <div style={styles.card}>
            <h2>Counter</h2>

            <p>Initial value: {initialCount}</p>

            <h3>Current count: {count}</h3>

            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>

            <button onClick={() => setCount(count - 1)}>
                Decrease
            </button>
        </div>
    );
}

const styles = {
    card: {
        padding: "20px",
        margin: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
    },
};

export default Counter;