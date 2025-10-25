import { useState } from "react";
import ContactItem from "./ContactItem";
import styles from "./ContactList.module.css";
import SearchBox from "./SearchBox";

const ContactList = ({ contacts, askDelete, askEdit, onBulkDelete }) => {
  const [deleteAll, setDeleteAll] = useState(false);
  const [selectedId, setSelectedId] = useState([]);
  const [searchBox, setSearchBox] = useState("");

  const searchHandler = (value) => {
    setSearchBox(value);
  };

  const searchText = searchBox.trim().toLowerCase();

  const filterSearch =
    searchText === ""
      ? contacts
      : contacts.filter((contact) => {
          const firstName = String(contact.name || "").toLowerCase();
          const lastName = String(contact.lastname || "").toLowerCase();
          const email = String(contact.email || "").toLowerCase();
          const phone = String(contact.phone || "").toLowerCase();
          return (
            firstName.includes(searchText) ||
            lastName.includes(searchText) ||
            email.includes(searchText) ||
            phone.includes(searchText)
          );
        });

  const toggleSelect = (id) => {
    setSelectedId((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedId.length === filterSearch.length) {
      setSelectedId([]);
    } else {
      setSelectedId(filterSearch.map((c) => c.id));
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>لیست مخاطبین</h2>
        <div className={styles.headerDetails}>
          <div className={styles.bulkActions}>
            {!deleteAll ? (
              <button
                onClick={() => setDeleteAll(true)}
                className={styles.deleteGp}
              >
                حذف گروهی
              </button>
            ) : (
              <>
                <div className={styles.selectAll}>
                  <label>
                    <input
                      type="checkbox"
                      checked={
                        selectedId.length === filterSearch.length &&
                        filterSearch.length > 0
                      }
                      onChange={toggleSelectAll}
                    />
                    انتخاب همه
                  </label>
                </div>
                <button
                  onClick={() => setDeleteAll(false)}
                  className={styles.cancelBtn}
                >
                  لغو
                </button>
                <button
                  disabled={selectedId.length === 0}
                  onClick={() => {
                    onBulkDelete(selectedId);
                    setSelectedId([]);
                    setDeleteAll(false);
                  }}
                  className={styles.deleteSelectedBtn}
                >
                  حذف موارد انتخاب شده ({selectedId.length})
                </button>
              </>
            )}
          </div>
          <SearchBox searchHandler={searchHandler} value={searchBox}/>
        </div>
      </div>

      {filterSearch.length ? (
        filterSearch.map((contact) => (
          <ContactItem
            key={contact.id}
            data={contact}
            askDelete={askDelete}
            askEdit={askEdit}
            deleteAll={deleteAll}
            selected={selectedId.includes(contact.id)}
            onSelectToggle={toggleSelect}
          />
        ))
      ) : (
        <p className={styles.noData}>هیچ مخاطبی وجود ندارد.</p>
      )}

      <p className={styles.resultCount}>
        {searchBox
          ? `نتیجه جستوجو ${filterSearch.length} از ${contacts.length}`
          : `تعداد کل مخاطبین : ${contacts.length}`}
      </p>
    </div>
  );
};

export default ContactList;
