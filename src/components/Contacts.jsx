import { useState } from "react";
import styles from "./Contacts.module.css";
import ContactList from "./ContactList";
import Modal from "./Modal.jsx";
import EditModal from "./EditModal.jsx";
import inputs from "../constants/inputs.js";
import { v4 } from "uuid";

const Contacts = () => {
  const [success, setSuccess] = useState("");
  const [alert, setAlert] = useState("");
  const [contacts, setContacts] = useState([]);
  const [contact, setContact] = useState({
    id: "",
    name: "",
    lastname: "",
    email: "",
    phone: "",
  });
  const [confirmAction, setConfirmAction] = useState({
    isOpen: false,
    type: "",
    payload: null,
  });
  const [editingContact, setEditingContact] = useState(null);

  const askConfirm = (type, payload = null) => {
    setConfirmAction({ isOpen: true, type, payload });
  };

  const closeConfirm = () =>
    setConfirmAction({ isOpen: false, type: "", payload: null });

  const handleConfirmAction = () => {
    const { type, payload } = confirmAction;

    if (type === "delete") {
      setContacts((prev) => prev.filter((c) => c.id !== payload));
      setSuccess("مخاطب با موفقیت حذف شد ✅");
    }

    if (type === "bulkDelete") {
      setContacts((prev) => prev.filter((c) => !payload.includes(c.id)));
      setSuccess("مخاطبین انتخاب‌شده با موفقیت حذف شدند ✅");
    }

    if (type === "edit") {
      setContacts((prev) =>
        prev.map((c) => (c.id === payload.id ? { ...payload } : c))
      );
      setEditingContact(null);
      setSuccess("تغییرات با موفقیت ذخیره شدند ✅");
    }

    if (type === "add") {
      setContacts((prev) => [...prev, { ...payload, id: v4() }]);
      setContact({ id: "", name: "", lastname: "", email: "", phone: "" });
      setSuccess("مخاطب با موفقیت اضافه شد ✅");
    }

    closeConfirm();
    setTimeout(() => setSuccess(""), 3000);
  };
  // delete
  const askDelete = (id) => askConfirm("delete", id);
  const onBulkDelete = (ids) => askConfirm("bulkDelete", ids);

  // edit
  const askEdit = (id) => {
    const selected = contacts.find((c) => c.id === id);
    if (!selected) return;
    setEditingContact({ ...selected });
  };
  const confirmEdit = (updated) => {
    askConfirm("edit", updated);
  };

  // add
  const changeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setContact((contact) => ({ ...contact, [name]: value }));
  };

  const addHandler = (event) => {
    event.preventDefault();
    if (
      !contact.name ||
      !contact.lastname ||
      !contact.email ||
      !contact.phone
    ) {
      setAlert("لطفا فیلد های بالا را کامل کنید!");
      return;
    }

    setAlert("");
    askConfirm("add", { ...contact });
  };

  const cancelEdit = () => setEditingContact(null);

  return (
    <>
      <form onSubmit={addHandler} className={styles.container}>
        {inputs.map((i, index) => (
          <div className={styles.inpBox} key={index}>
            <label htmlFor={i.name} className={styles.inputLbl}>{i.id}</label>
            <input
              type={i.type}
              name={i.name}
              id={i.name}
              value={contact[i.name]}
              onChange={changeHandler}
            />
          </div>
        ))}
        <button type="submit">اضافه کردن به لیست</button>
      </form>

      <div className={styles.alert}>{alert && <p>{alert}</p>}</div>

      <ContactList
        contacts={contacts}
        askDelete={askDelete}
        askEdit={askEdit}
        onBulkDelete={onBulkDelete}
      />
      <Modal
        isOpen={confirmAction.isOpen}
        title="تأیید عملیات"
        message={
          confirmAction.type === "delete"
            ? "آیا از حذف این مخاطب اطمینان دارید؟"
            : confirmAction.type === "bulkDelete"
            ? "آیا از حذف مخاطبین انتخاب‌شده اطمینان دارید؟"
            : confirmAction.type === "edit"
            ? "آیا از ذخیره تغییرات مطمئن هستید؟"
            : confirmAction.type === "add"
            ? "آیا از افزودن این مخاطب مطمئن هستید؟"
            : ""
        }
        onConfirm={() => handleConfirmAction()}
        onCancel={closeConfirm}
      />
      <EditModal
        contact={editingContact}
        onSave={confirmEdit}
        onCancel={cancelEdit}
      />
      <div className={styles.success}>{success && <p>{success}</p>}</div>
    </>
  );
};

export default Contacts;
