// import { createContext, useReducer, useContext } from "react";

// // --- Reducer ---

// function reducer(state, action) {
//   switch (action.type) {
//     case "SET_NAME":
//       return { ...state, name: action.payload };
//     case "RESET":
//       return { ...state, name: "" };
//     default:
//       return state;
//   }
// }

// // --- Context ---
// const stateContext = createContext();
// const dispatchContext = createContext();

// const GlobalProvider = ({ children }) => {
//   const [state, dispatch] = useReducer(reducer, { name: "" });
//   return (
//     <stateContext.Provider value={state}>
//       <dispatchContext.Provider value={dispatch}>
//         {children}
//       </dispatchContext.Provider>
//     </stateContext.Provider>
//   );
// };

// function NameInput() {
//   const state = useContext(stateContext);
//   const dispatch = useContext(dispatchContext);
//   return (
//     <div>
//       <input
//         value={state.name}
//         onChange={(e) =>
//           dispatch({ type: "SET_NAME", payload: e.target.value })
//         }
//         placeholder="Nhập tên..."
//       />
//       <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>
//     </div>
//   );
// }

// function TestA() {
//   return (
//     <>
//       <input onChange={() => console.log("test a")} type="text" name="" id="" />
//     </>
//   );
// }

// // --- App ---
// export default function App() {
//   return (
//     <GlobalProvider>
//       <NameInput />
//       <TestA />
//     </GlobalProvider>
//   );
// }

// // --- Components ---
