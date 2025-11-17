import { createContext, useEffect, useReducer } from "react";

const initialState = {
  contacts: [],
  contact: { name: "", lastname: "", email: "", phone: "" },
  success: "",
  alert: "",
  confirmAction: { isOpen: false, type: "", payload: null },
  editingContact: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_CONTACT_FIELD":
      return {
        ...state,
        contact: { ...state.contact, [action.name]: action.value },
      };

    case "ASK_CONFIRM":
      return {
        ...state,
        confirmAction: {
          isOpen: true,
          type: action.actionType,
          payload: action.payload,
        },
      };

    case "CLOSE_CONFIRM":
      return {
        ...state,
        confirmAction: { isOpen: false, type: "", payload: null },
      };

    case "ADD_CONTACT":
      return {
        ...state,
        contacts: [...state.contacts, { ...action.payload }],
        success: "مخاطب اضافه شد",
        contact: { name: "", lastname: "", email: "", phone: "" },
      };

    case "DELETE_CONTACT":
      return {
        ...state,
        contacts: state.contacts.filter((c) => c.id !== action.id),
        success: "مخاطب حذف شد",
      };

    case "BULK_DELETE":
      return {
        ...state,
        contacts: state.contacts.filter((c) => !action.ids.includes(c.id)),
        success: "موارد انتخاب‌شده حذف شدند",
      };

    case "START_EDIT":
      return { ...state, editingContact: action.payload };

    case "CONFIRM_EDIT":
      return {
        ...state,
        contacts: state.contacts.map((c) =>
          c.id === action.payload.id ? action.payload : c
        ),
        success: "ویرایش شد",
        editingContact: null,
      };

    case "SET_ALERT":
      return { ...state, alert: action.payload };

    case "SET_SUCCESS":
      return { ...state, success: action.payload };

    default:
      return state;
  }
}

export const ContactsContext = createContext();

const ContactsProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  useEffect(() => {
    if (state.success) {
      const timer = setTimeout(() => {
        dispatch({ type: "SET_SUCCESS", payload: "" });
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [state.success]);

  return (
    <ContactsContext.Provider value={{ state, dispatch }}>
      {children}
    </ContactsContext.Provider>
  );
};

export default ContactsProvider;
