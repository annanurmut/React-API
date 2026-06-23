import React, { useState, useEffect } from "react";
import axios from "axios";
import logo from "./logo.svg";

function App() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/contacts")
      .then((res) => setContacts(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div style={styles.container}>

      {/* LOGO */}
      <img src={logo} alt="logo" style={styles.logo} />

      {/* TITLE */}
      <h2 style={styles.title}>DAFTAR KONTAK</h2>

      {/* CARD */}
      <div style={styles.card}>
        {contacts.map((item) => (
          <div key={item.id} style={styles.item}>
            <p><b>Nama :</b> {item.name}</p>
            <p><b>No Telp :</b> {item.telp}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    backgroundColor: "#1e1e1e",
    minHeight: "100vh",
    paddingTop: "40px",
    color: "white"
  },
  logo: {
    width: "180px",
    marginBottom: "10px",
    animation: "spin 10s linear infinite"
  },
  title: {
    marginBottom: "20px",
    letterSpacing: "2px"
  },
  card: {
    background: "white",
    width: "300px",
    margin: "0 auto",
    padding: "15px",
    borderRadius: "10px",
    color: "black"
  },
  item: {
    borderBottom: "1px solid #ddd",
    padding: "10px"
  }
};

export default App;