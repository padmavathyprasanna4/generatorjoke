// src/actions/jokeActions.jsx

export const FETCH_JOKE_REQUEST = "FETCH_JOKE_REQUEST";
export const FETCH_JOKE_SUCCESS = "FETCH_JOKE_SUCCESS";
export const FETCH_JOKE_FAILURE = "FETCH_JOKE_FAILURE";

export const fetchJokeRequest = () => ({ type: FETCH_JOKE_REQUEST });
export const fetchJokeSuccess = (joke) => ({ type: FETCH_JOKE_SUCCESS, payload: joke });
export const fetchJokeFailure = (error) => ({ type: FETCH_JOKE_FAILURE, payload: error });

export const fetchRandomJoke = () => {
  return async (dispatch) => {
    dispatch(fetchJokeRequest());

    try {
      const res = await fetch("https://official-joke-api.appspot.com/random_joke");
      if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);

      const data = await res.json();

      // Expected: { id, type, setup, punchline }
      if (!data?.setup || !data?.punchline) {
        throw new Error("Invalid joke format received from API.");
      }

      dispatch(
        fetchJokeSuccess({
          id: data.id,
          type: data.type,
          setup: data.setup,
          punchline: data.punchline,
        })
      );
    } catch (err) {
      dispatch(fetchJokeFailure(err?.message || "Something went wrong."));
    }
  };
};
