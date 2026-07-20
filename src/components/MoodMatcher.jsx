import { useState } from "react";

function MoodMatcher({ onMovieRecommendation }) {
    const [mood, setMood] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();

        if (!mood.trim()) {
            setError("Please describe your mood first.");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const response = await fetch(
                "http://localhost:5000/api/mood-matcher",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        mood: mood.trim(),
                    }),
                }
            );

            if (!response.ok) {
                throw new Error("Mood matcher request failed");
            }

            const data = await response.json();

            onMovieRecommendation(data.movieTitle);
            setMood("");
        } catch (error) {
            console.error(error);
            setError("Unable to find a movie right now.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="mood-matcher-wrapper">
            <form
                className="mood-matcher"
                onSubmit={handleSubmit}
            >
                <input
                    type="text"
                    value={mood}
                    onChange={(event) => {
                        setMood(event.target.value);
                        setError("");
                    }}
                    placeholder="How are you feeling?"
                    aria-label="Describe your mood"
                />

                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading
                        ? "Finding..."
                        : "Mood Match"}
                </button>
            </form>

            {error && (
                <p className="mood-error">
                    {error}
                </p>
            )}
        </div>
    );
}

export default MoodMatcher;