import React from "react";

function UserProfile({ name, role }) {
    return (
        <div style={styles.card}>
            <h2>User Profile</h2>

            <p>
                <strong>Name:</strong> {name}
            </p>

            <p>
                <strong>Role:</strong> {role}
            </p>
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

export default UserProfile;