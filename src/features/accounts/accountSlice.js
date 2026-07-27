const accountInitialState = {
  balance: 0,
  loan: 0,
  loanPurpose: "",
  convertingCurrency: false,
};

export default function reducer(state = accountInitialState, action) {
  switch (action.type) {
    case "account/deposit":
      return {
        ...state,
        balance: state.balance + action.payload,
        convertingCurrency: false,
      };
    case "account/withdraw":
      return { ...state, balance: state.balance - action.payload };
    case "account/loan":
      return {
        ...state,
        balance: state.balance + action.payload.loan,
        loan: action.payload.loan,
        loanPurpose: action.payload.loanPurpose,
      };
    case "account/payLoan":
      return {
        ...state,
        balance: state.balance - state.loan,
        loan: 0,
        loanPurpose: "",
      };
    case "account/convertingCurrency":
      return {
        ...state,
        convertingCurrency: true,
      };
    default:
      return state;
  }
}

export function deposit(amount, currency) {
  if (currency === "USD") return { type: "account/deposit", payload: amount };

  return async function (dispatch, getState) {
    dispatch({ type: "account/convertingCurrency" });

    try {
      const res = await fetch(
        `https://api.frankfurter.app?amount=${amount}&from=${currency}&to=USD`,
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
        }, 5000),
      );

      dispatch({ type: "account/deposit", payload: converted });
    } catch (error) {
      console.error(error);
      // Fallback or dispatch an error action if you have one
      dispatch({ type: "account/deposit", payload: amount });
    }
  };
}

export function withdraw(amount) {
  return { type: "account/withdraw", payload: amount };
}
export function loan(loan, loanPurpose) {
  //   if (loan) return null;
  return { type: "account/loan", payload: { loan, loanPurpose } };
}
export function payLoan() {
  return { type: "account/payLoan" };
}
