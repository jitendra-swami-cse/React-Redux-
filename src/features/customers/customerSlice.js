const customerInitialState = {
  fullName: "",
  nationalID: "",
  createdAt: "",
};

export default function reducer(state = customerInitialState, action) {
  switch (action.type) {
    case "customer/createCustomer":
      return {
        ...state,
        fullName: action.payload.fullName,
        nationalID: action.payload.nationalID,
        createdAt: action.payload.createdAt,
      };
    case "customer/updateName":
      return { ...state, newName: action.payload.newName };

    default:
      return state;
  }
}

export function createCustomer(fullName, nationalID, createdAt) {
  return {
    type: "customer/createCustomer",
    payload: { fullName, nationalID, createdAt: new Date().toDateString() },
  };
}
export function updateName(newName) {
  return { type: "customer/updateName", payload: { newName } };
}
