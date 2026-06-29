# Final Frontend Interview Q/A List

## Q1. Why are we using React in this project?
React helps us build the UI using reusable components and state-driven rendering.

## Q2. Why are we using Vite?
Vite gives a fast development server and simple frontend setup with less configuration.

## Q3. Why are we using Tailwind CSS?
Tailwind helps build UI quickly using utility classes directly in JSX.

## Q4. Why are we using Axios instead of `fetch`?
Axios gives cleaner syntax, automatic JSON handling, and easier error handling, while `fetch` requires more manual steps.

## Q5. Is `fetch` wrong?
No. `fetch` is a native browser API and is completely valid, but Axios is often more convenient for CRUD apps.

## Q6. Why do we keep [`client`](client) separate from [`server`](../server)?
Because frontend and backend are separate applications with different responsibilities. The client handles UI and the server handles API and database logic.

## Q7. Why do we use a `server-client` folder structure?
Because it keeps the project organized and clearly separates frontend and backend concerns.

## Q8. What is React state?
State is data that React remembers and uses to re-render the UI when that data changes.

## Q9. Why do we use [`useState()`](src/App.jsx:1)?
We use [`useState()`](src/App.jsx:1) to store component data like input values, selected user, and todo list in memory inside React.

## Q10. Why is `useState` important?
It makes the UI interactive. Without state, the UI cannot react properly to user actions or data changes.

## Q11. What happens when state changes?
React re-renders the component and updates the visible UI based on the new state.

## Q12. What is a controlled input?
A controlled input is an input whose value is controlled by React state.

## Q13. Why do we use `value` and `onChange` together in inputs?
Because `value` binds the input to state and `onChange` updates the state when the user types.

## Q14. What does this do?
```jsx
value={name}
onChange={(e) => setName(e.target.value)}
```
It makes the input controlled by React state.

## Q15. Why do we use [`useState`](src/App.jsx:1) for `name`, `email`, and `todoTitle`?
Because those values change based on user input, so React needs to store and track them.

## Q16. Why do we use [`useState`](src/App.jsx:1) for `selectedUser`?
Because the UI depends on which user is currently selected.

## Q17. Why do we use [`useState`](src/App.jsx:1) for `users` and `todos`?
Because those lists change when we create new users or todos and React must re-render the list.

## Q18. Why use local fake data first before API integration?
Because it helps us understand frontend state and UI logic before mixing backend complexity.

## Q19. Why do we create layout before API integration?
Because UI structure should be clear before adding state, networking, and backend logic.

## Q20. Why is the layout split into Users and Todos?
Because todos belong to users, so the UI should reflect the same parent-child relationship as the backend.

## Q21. Why does todo creation depend on selected user?
Because a todo is a child resource and must belong to a specific user.

## Q22. Why do we filter todos by `userId`?
Because only the selected user's todos should be shown.

## Q23. What does this mean?
```jsx
todos.filter((todo) => todo.userId === selectedUser._id)
```
It means show only the todos that belong to the selected user.

## Q24. Why do we use `.map()` in React?
We use `.map()` to render lists of items like users and todos.

## Q25. Why does React need a `key` in list rendering?
React uses the `key` to identify each item efficiently during re-rendering.

## Q26. Why do we use `_id` as the key?
Because `_id` is unique for each user or todo.

## Q27. What is conditional rendering?
Conditional rendering means showing different UI based on conditions.

## Q28. Example of conditional rendering in this app?
```jsx
selectedUser ? "Selected user" : "No user selected"
```
This shows different text depending on whether a user is selected.

## Q29. Why do we validate empty inputs before creating user or todo?
Because blank data should not be added to the UI or sent to the backend.

## Q30. Why do we use `.trim()` in validation?
Because it removes extra spaces and prevents inputs containing only whitespace from being treated as valid.

## Q31. Why do we clear the form after creating a user or todo?
Because it improves UX and indicates that the action was completed.

## Q32. Why do we use functional state update?
Example:
```jsx
setUsers((prevUsers) => [newUser, ...prevUsers])
```
Because the next state depends on the previous state.

## Q33. Why is functional update safer?
Because React state updates can be asynchronous, and functional updates avoid stale state issues.

## Q34. Why do we add new items at the top of the list?
Because it gives immediate visual feedback and shows the latest item first.

## Q35. Why do we keep frontend todo shape similar to backend shape?
Because it makes API integration easier and reduces transformation logic.

## Q36. What is the current frontend todo shape?
```jsx
{
  _id,
  userId,
  title,
  completed,
}
```

## Q37. Why is this useful before backend integration?
Because once the backend is connected, the frontend already understands the same object structure.

## Q38. What is JSX?
JSX is syntax that lets us write HTML-like UI inside JavaScript.

## Q39. Why do we use `className` instead of `class` in React?
Because `class` is a reserved JavaScript keyword, so React uses `className`.

## Q40. Why do we use Tailwind utility classes in JSX?
Because Tailwind lets us style components quickly without writing separate CSS for every element.

## Q41. What is the role of [`src/App.jsx`](src/App.jsx)?
[`src/App.jsx`](src/App.jsx) is the main root component that currently holds the dashboard UI and local frontend state.

## Q42. What is the role of [`src/main.jsx`](src/main.jsx:1)?
[`src/main.jsx`](src/main.jsx:1) mounts the React app into the DOM.

## Q43. What is the role of [`vite.config.js`](vite.config.js:1)?
[`vite.config.js`](vite.config.js:1) configures Vite and integrates plugins like React and Tailwind.

## Q44. Why do we import Tailwind in [`src/index.css`](src/index.css:1)?
Because that makes Tailwind utilities available across the whole frontend app.

## Q45. What is CORS and why does frontend care about it?
CORS is a browser security rule that controls whether frontend JavaScript can call a backend running on a different origin.

## Q46. Why did browser direct visit work without CORS, but frontend fetch may fail?
Because direct browser navigation is not the same as a cross-origin JavaScript request from a frontend app.

## Q47. Why are `useState` questions common in interviews?
Because `useState` tests whether you understand React’s core rendering model, controlled inputs, and UI updates.

## Q48. How would you answer `Why useState?` in an interview?
We use `useState` to store changing data inside a component so React can re-render the UI when that data changes.

## Q49. How would you answer `When should you use useState?` in an interview?
Use `useState` when a value changes over time because of user interaction, API response, or internal UI behavior.

## Q50. How would you answer `What have you built on the frontend till now?` in an interview?
I built a React + Vite + Tailwind client with a dashboard layout, controlled inputs, local state for users and todos, selected-user based filtering, and frontend logic prepared for backend API integration.

## Recruiter and HR style quick questions

### Q51. What frontend stack are you using?
React, Vite, Tailwind CSS, and Axios.

### Q52. Why did you choose React + Vite?
Because React is strong for component-based UI and Vite gives fast setup and a fast dev experience.

### Q53. Are you comfortable with state management?
Yes, I am currently using React state with `useState` and building understanding from first principles before moving to larger state libraries.

### Q54. Have you worked with APIs from frontend?
Yes, I am preparing the frontend to connect to a MongoDB-backed Express backend using Axios.

### Q55. Can you explain a real feature you built?
Yes, I built a user-and-todo dashboard where users are selected from one panel and their related todos are shown in another panel using React state and conditional rendering.

### Q56. How do you think about frontend architecture?
I separate layout, state, and API integration step by step so the UI remains understandable and scalable.

### Q57. What are you learning next from here?
Next I am connecting this React frontend to the backend API and replacing local mock state with real MongoDB-backed data.
