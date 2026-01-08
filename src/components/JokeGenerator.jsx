// src/components/JokeGenerator.jsx

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRandomJoke } from "../actions/jokeActions";

export default function JokeGenerator() {
  const dispatch = useDispatch();
  const { joke, loading, error } = useSelector((s) => s.jokesState);

  const [showPunchline, setShowPunchline] = useState(false);

  useEffect(() => {
    dispatch(fetchRandomJoke());
  }, [dispatch]);

  // Reset punchline visibility when a new joke loads
  useEffect(() => {
    setShowPunchline(false);
  }, [joke?.id]);

  const retry = () => dispatch(fetchRandomJoke());

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Joke Generator (Redux Thunk)</h2>

      {loading && <p style={styles.info}>Loading a joke...</p>}

      {error && (
        <div style={styles.errorBox}>
          <p style={styles.errorText}>Error: {error}</p>
          <button style={styles.button} onClick={retry}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && joke && (
        <div style={styles.card}>
          <p style={styles.type}>Type: {joke.type}</p>
          <p style={styles.setup}>{joke.setup}</p>

          {showPunchline ? (
            <p style={styles.punchline}>{joke.punchline}</p>
          ) : (
            <button style={styles.secondaryButton} onClick={() => setShowPunchline(true)}>
              Show Punchline
            </button>
          )}
        </div>
      )}

      <button
        style={{ ...styles.button, opacity: loading ? 0.7 : 1 }}
        onClick={retry}
        disabled={loading}
      >
        {loading ? "Fetching..." : "New Joke"}
      </button>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 700,
    margin: "40px auto",
    padding: 20,
    border: "1px solid #ddd",
    borderRadius: 12,
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
  },
  title: { marginBottom: 16 },
  info: { fontSize: 16 },
  card: {
    marginTop: 12,
    padding: 16,
    borderRadius: 12,
    border: "1px solid #eee",
    background: "#fafafa",
    textAlign: "left",
  },
  type: { margin: 0, fontSize: 12, color: "#444" },
  setup: { fontSize: 18, margin: "12px 0" },
  punchline: { fontSize: 18, fontWeight: "bold", margin: "12px 0 0" },
  button: {
    marginTop: 12,
    padding: "10px 16px",
    borderRadius: 10,
    border: "none",
    cursor: "pointer",
    background: "#111",
    color: "white",
    fontSize: 14,
    width: "100%",
  },
  secondaryButton: {
    padding: "10px 16px",
    borderRadius: 10,
    border: "1px solid #111",
    cursor: "pointer",
    background: "white",
    color: "#111",
    fontSize: 14,
  },
  errorBox: {
    padding: 12,
    borderRadius: 10,
    background: "#ffe8e8",
    border: "1px solid #ffbdbd",
    marginTop: 10,
    textAlign: "left",
  },
  errorText: { margin: 0, color: "#a40000" },
};
