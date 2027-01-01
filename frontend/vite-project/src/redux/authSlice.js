// Import createSlice from Redux Toolkit.
// It helps us create a Redux slice without writing everything manually.
import { createSlice } from "@reduxjs/toolkit";


// Create an authentication slice.
const authSlice = createSlice({

  // Name of this slice.
  // In store.js, we register it as "auth".
  name: "auth",

  // Initial data when the application starts.
  initialState: {
    loading: false, // Signup/login is not processing initially.
    user: null,     // No user information stored initially.
  },

  // These are the functions that describe HOW our state changes.
  reducers: {

    // Function to update loading.
    setLoading: (state, action) => {

      // Put the value received from dispatch into state.loading.
      // Example: dispatch(setLoading(true))
      // action.payload will be true.
      state.loading = action.payload;
    },

    // Function to update user information.
    setUser: (state, action) => {

      // Put the user data received from dispatch into state.user.
      // Example: dispatch(setUser(userData))
      state.user = action.payload;
    },
  },
});


// Export the action functions.
// Other components like Signup.jsx can import and dispatch them.
export const { setLoading, setUser } = authSlice.actions;


// Export the reducer function.
// store.js imports this to manage the authentication state.
export default authSlice.reducer;