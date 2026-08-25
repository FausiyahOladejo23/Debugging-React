import React, { useState } from "react";
import Counter from "./Counter";
import UserProfile from "./UserProfile";

function App() {
    const [count, setCount] = useState(5);

    const resetCounter = () => {
        setCount(0);
    };

    return (
        <div style={styles.container}>
            <h1>React Developer Tools Debugging</h1>

            <UserProfile
                name="Dami"
                role="Computer Engineering Student"
            />

            <Counter initialCount={count} />

            <button onClick={resetCounter}>
                Reset Counter
            </button>
        </div>
    );
}

const styles = {
    container: {
        minHeight: "100vh",
        padding: "40px",
        fontFamily: "Arial",
        backgroundColor: "#f5f5f5",
    },
};

export default App;