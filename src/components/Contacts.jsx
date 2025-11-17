import { useContext } from "react";
import styles from "./Contacts.module.css";
import ContactList from "./ContactList";
import Modal from "./Modal.jsx";
import EditModal from "./EditModal.jsx";
import inputs from "../constants/inputs.js";
import { v4 } from "uuid";
import { ContactsContext } from "../contexts/ContactsProvider.jsx";

const Contacts = () => {
  const { state, dispatch } = useContext(ContactsContext);

  const askConfirm = (type, payload = null) => {
    dispatch({
      type: "ASK_CONFIRM",
      actionType: type,
      payload,
    });
  };

  const closeConfirm = () => dispatch({ type: "CLOSE_CONFIRM" });

  const handleConfirmAction = () => {
    const { type, payload } = state.confirmAction;
    if (type === "delete") {
      dispatch({ type: "DELETE_CONTACT", id: payload });
    }

    if (type === "bulkDelete") {
      dispatch({ type: "BULK_DELETE", ids: payload });
    }

    if (type === "edit") {
      dispatch({ type: "CONFIRM_EDIT", payload });
    }

    if (type === "add") {
      dispatch({ type: "ADD_CONTACT", payload: { ...payload, id: v4() } });
    }

    dispatch({ type: "CLOSE_CONFIRM" });
  };
  // delete
  const askDelete = (id) => askConfirm("delete", id);
  const onBulkDelete = (ids) => askConfirm("bulkDelete", ids);

  // edit
  const askEdit = (id) => {
    const selected = state.contacts.find((c) => c.id === id);
    if (!selected) return;

    dispatch({ type: "START_EDIT", payload: selected });
  };

  const confirmEdit = (updated) => {
    askConfirm("edit", updated);
  };

  const cancelEdit = () => dispatch({ type: "START_EDIT", payload: null });

  // add
  const changeHandler = (e) => {
    dispatch({
      type: "SET_CONTACT_FIELD",
      name: e.target.name,
      value: e.target.value,
    });
  };

  const addHandler = (event) => {
    event.preventDefault();
    if (
      !state.contact.name ||
      !state.contact.lastname ||
      !state.contact.email ||
      !state.contact.phone
    ) {
      dispatch({ type: "SET_ALERT", payload: "لطفا فیلدها را کامل کنید!" });
      return;
    }

    dispatch({ type: "SET_ALERT", payload: "" });
    dispatch({
      type: "ASK_CONFIRM",
      actionType: "add",
      payload: state.contact,
    });
  };


  return (
    <>
      <form onSubmit={addHandler} className={styles.container}>
        {inputs.map((i, index) => (
          <div className={styles.inpBox} key={index}>
            <label htmlFor={i.name} className={styles.inputLbl}>
              {i.id}
            </label>
            <input
              type={i.type}
              name={i.name}
              id={i.name}
              value={state.contact[i.name]}
              onChange={changeHandler}
            />
          </div>
        ))}
        <button type="submit">اضافه کردن به لیست</button>
      </form>

      <div className={styles.alert}>{state.alert && <p>{state.alert}</p>}</div>

      <ContactList
        contacts={state.contacts}
        askDelete={askDelete}
        askEdit={askEdit}
        onBulkDelete={onBulkDelete}
      />
      <Modal
        isOpen={state.confirmAction.isOpen}
        title="تأیید عملیات"
        message={
          state.confirmAction.type === "delete"
            ? "آیا از حذف این مخاطب اطمینان دارید؟"
            : state.confirmAction.type === "bulkDelete"
            ? "آیا از حذف مخاطبین انتخاب‌شده اطمینان دارید؟"
            : state.confirmAction.type === "edit"
            ? "آیا از ذخیره تغییرات مطمئن هستید؟"
            : state.confirmAction.type === "add"
            ? "آیا از افزودن این مخاطب مطمئن هستید؟"
            : ""
        }
        onConfirm={() => handleConfirmAction()}
        onCancel={closeConfirm}
      />
      <EditModal
        contact={state.editingContact}
        onSave={confirmEdit}
        onCancel={cancelEdit}
      />
      <div className={styles.success}>
        {state.success && <p>{state.success}</p>}
      </div>
    </>
  );
};

export default Contacts;
