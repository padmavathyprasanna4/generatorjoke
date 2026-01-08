// src/reducers/jokeReducer.jsx

import {
  FETCH_JOKE_REQUEST,
  FETCH_JOKE_SUCCESS,
  FETCH_JOKE_FAILURE,
} from "../actions/jokeActions";

const initialState = {
  joke: null,
  loading: false,
  error: null,
};

export default function jokeReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_JOKE_REQUEST:
      return { ...state, loading: true, error: null };

    case FETCH_JOKE_SUCCESS:
      return { ...state, loading: false, joke: action.payload, error: null };

    case FETCH_JOKE_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
}
