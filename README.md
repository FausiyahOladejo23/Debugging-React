# React Developer Tools Debugging Process

## Overview

This project was created to practise debugging a React application using React Developer Tools. The application contains multiple components, state management, and props passing. The debugging process focused on inspecting the component tree, checking state and props, identifying an unexpected behaviour, fixing the issue, and verifying that the application worked correctly afterwards.

## 1. Application Setup

The application was created using Create React App. The project contained three main components:

* `App.js` - The root component and owner of the counter state.
* `Counter.js` - Displays and modifies the counter.
* `UserProfile.js` - Displays user information received through props.

The application was started locally using:

```bash
npm start
```

The application was then opened in the browser for testing.

## 2. Installing React Developer Tools

React Developer Tools was installed as a browser extension. After opening the application, the browser Developer Tools were opened and the **Components** tab was selected.

The React component tree displayed the structure of the application:

```text
App
├── UserProfile
└── Counter
```

This made it possible to inspect individual components and view their props and state.

## 3. Inspecting Components

The `UserProfile` component was selected first to verify that its props were being passed correctly.

The component received:

```text
name: "Dami"
role: "Computer Engineering Student"
```

The `Counter` component was then inspected. Its initial implementation received an `initialCount` prop and used it to initialize its internal state:

```js
const [count, setCount] = useState(initialCount);
```

React Developer Tools made it possible to see the difference between the component's prop and its internal state.

## 4. Issue Identified

The main issue occurred when the counter was increased and then the **Reset Counter** button was clicked.

Initially, the application had:

```text
App count: 5
Counter count: 5
```

After increasing the counter:

```text
Counter count: 6
```

When the Reset Counter button was clicked, the state in `App` changed to:

```text
App count: 0
```

However, the Counter component's internal state remained at:

```text
Counter count: 6
```

This resulted from using:

```js
const [count, setCount] = useState(initialCount);
```

The value passed to `useState()` is only used when the component is initially mounted. Changes to the `initialCount` prop do not automatically update the component's internal state.

Therefore, the parent and child components could contain different counter values.

## 5. Debugging and Solution

To solve the problem, the counter state was moved entirely to the `App` component. Instead of maintaining a separate copy of the state inside `Counter`, the `count` value and `setCount` function were passed to `Counter` as props.

The updated `Counter` component receives:

```js
function Counter({ count, setCount }) {
```

The parent component passes them using:

```jsx
<Counter
  count={count}
  setCount={setCount}
/>
```

The counter is then updated directly using:

```js
setCount(count + 1);
```

or:

```js
setCount(count - 1);
```

This ensures that there is only one source of truth for the counter value.

## 6. Verification

After implementing the fix, the application was tested again.

The following actions were performed:

1. The application was loaded and the initial counter value was confirmed.
2. The **Increase** button was clicked to verify that the counter increased.
3. The **Decrease** button was clicked to verify that the counter decreased.
4. The **Reset Counter** button was clicked to verify that the counter returned to `0`.
5. React Developer Tools was opened again to inspect the state and props.
6. The `App` and `Counter` components were checked to confirm that they contained the same counter value.

The counter behaved correctly after the changes, and the state was synchronized between the parent and child components.

## 7. Key Lessons Learned

This debugging exercise demonstrated several important React concepts:

### Props

Props allow data and functions to be passed from a parent component to a child component.

### State

State stores information that can change during the lifetime of a component.

### Single Source of Truth

Keeping related state in one appropriate component helps prevent inconsistencies between components.

### React Developer Tools

React Developer Tools can be used to inspect:

* The React component hierarchy
* Component props
* Component state
* Changes to state during interaction
* Relationships between parent and child components

### Debugging

Instead of relying only on the application's visible behaviour, Developer Tools can be used to inspect the internal state and props of individual components. This makes it easier to identify the exact source of unexpected behaviour.

## Conclusion

The debugging exercise was successfully completed using React Developer Tools. The initial application contained a state synchronization issue caused by using a prop to initialize separate state in the `Counter` component. By moving the counter state to the parent component and passing the state and its setter function as props, the issue was resolved.

The final application was tested successfully, and React Developer Tools was used to confirm that the components were receiving and updating their values correctly.
