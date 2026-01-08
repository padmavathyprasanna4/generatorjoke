// src/store/store.jsx

import { createStore, applyMiddleware, combineReducers } from "redux";
import { thunk } from "redux-thunk";
import jokeReducer from "../reducers/jokeReducer";

const rootReducer = combineReducers({
  jokesState: jokeReducer,
});

export const store = createStore(rootReducer, applyMiddleware(thunk));
