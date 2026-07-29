import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  balance: 0,
  loan: 0,
  loanPurpose: "",
  convertingCurrency: false,
};

const accountSlice = createSlice({
  name: "account",
  initialState,
  reducers: {
    deposit(state, action) {
      state.balance += action.payload;
      state.convertingCurrency = false;
    },
    withdraw(state, action) {
      state.balance -= action.payload;
    },
    requestLoan: {
      prepare(loanAmount, loanPurpose) {
        return {
          payload: {
            loanAmount,
            loanPurpose,
          },
        };
      },
      reducer(state, action) {
        if (state.loan > 0) return;
        state.loan = action.payload.loanAmount;
        state.loanPurpose = action.payload.loanPurpose;
        state.balance += action.payload.loanAmount;
      },
    },
    payLoan(state) {
      state.balance -= state.loan;
      state.loan = "";
      state.loanPurpose = "";
    },
    convertingCurrency(state) {
      state.convertingCurrency = true;
    },
  },
});

export function deposit(amount, currency) {
  if (currency === "USD") return { type: "account/deposit", payload: amount };
  return async function (dispatch, getState) {
    dispatch({ type: "account/convertingCurrency" });

    try {
      const res = await fetch(
        `https://api.frankfurter.dev/v1/latest?amount=${amount}&base=${currency}&symbols=USD`,
      );

      if (!res.ok) throw new Error("Could not fetch conversion rates");

      const data = await res.json();
      const converted = data.rates.USD;

      await new Promise((res) =>
        setTimeout(() => {
          console.log(
            `converted ${amount} ${currency} to ${converted} USD. Timeout Completed.`,
          );
          res();
        }, 2000),
      );

      dispatch({ type: "account/deposit", payload: converted });
    } catch (error) {
      console.error(error);
      // Fallback or dispatch an error action if you have one
      dispatch({ type: "account/deposit", payload: amount });
    }
  };
}

// export default function reducer(state = accountInitialState, action) {
//   switch (action.type) {
//     case "account/deposit":
//       return {
//         ...state,
//         balance: state.balance + action.payload,
//         convertingCurrency: false,
//       };
//     case "account/withdraw":
//       return { ...state, balance: state.balance - action.payload };
//     case "account/loan":
//       return {
//         ...state,
//         balance: state.balance + action.payload.loan,
//         loan: action.payload.loan,
//         loanPurpose: action.payload.loanPurpose,
//       };
//     case "account/payLoan":
//       return {
//         ...state,
//         balance: state.balance - state.loan,
//         loan: 0,
//         loanPurpose: "",
//       };
//     case "account/convertingCurrency":
//       return {
//         ...state,
//         convertingCurrency: true,
//       };
//     default:
//       return state;
//   }
// }

// export function withdraw(amount) {
//   return { type: "account/withdraw", payload: amount };
// }
// export function loan(loan, loanPurpose) {
//   //   if (loan) return null;
//   return { type: "account/loan", payload: { loan, loanPurpose } };
// }
// export function payLoan() {
//   return { type: "account/payLoan" };
// }
export default accountSlice.reducer;
export const { withdraw, requestLoan, payLoan } = accountSlice.actions;

// console.log(accountSlice);

// https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/{endpoint}
