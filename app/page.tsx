"use client";

import { useState } from "react";

type Employee = {
  id: number;
  name: string;
  phone: string;
  role: string;
};

export default function Home() {
  const [page, setPage] = useState("login");
  const [role, setRole] = useState("");
  const [search, setSearch] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  const employees: Employee[] = [
    { id: 1, name: "Rahul Sharma", phone: "9876543210", role: "Engineer" },
    { id: 2, name: "Priya Singh", phone: "9123456780", role: "HR" },
    { id: 3, name: "Amit Patel", phone: "9988776655", role: "Manager" },
  ];

  const filtered = employees.filter(
    (e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.phone.includes(search)
  );

  // ---------------- LOGIN ----------------
  if (page === "login") {
    return (
      <div style={styles.loginContainer}>
        <div style={styles.card}>
          <h1 style={styles.title}>Employee Portal</h1>
          <p style={styles.subtitle}>Secure Data Management</p>

          <button
            style={styles.primaryBtn}
            onClick={() => {
              setRole("employee");
              setPage("employee");
            }}
          >
            Employee Login
          </button>

          <button
            style={styles.secondaryBtn}
            onClick={() => {
              setRole("admin");
              setPage("admin");
            }}
          >
            Admin Login
          </button>
        </div>
      </div>
    );
  }

  // ---------------- EMPLOYEE ----------------
  if (page === "employee") {
    return (
      <div style={styles.page}>
        <h2 style={styles.heading}>Employee Dashboard</h2>

        <div style={styles.card}>
          <input style={styles.input} placeholder="Full Name" />
          <input style={styles.input} placeholder="Phone Number" />
          <input style={styles.input} placeholder="Bank Account" />

          <button style={styles.primaryBtn}>Save Details</button>
        </div>

        <button style={styles.logout} onClick={() => setPage("login")}>
          Logout
        </button>
      </div>
    );
  }

  // ---------------- ADMIN ----------------
  if (page === "admin") {
    return (
      <div style={styles.page}>
        <h2 style={styles.heading}>Admin Dashboard</h2>

        <input
          style={styles.search}
          placeholder="Search by name or phone"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div style={styles.list}>
          {filtered.map((emp) => (
            <div
              key={emp.id}
              style={styles.listItem}
              onClick={() => setSelectedEmployee(emp)}
            >
              <strong>{emp.name}</strong>
              <p>{emp.phone}</p>
            </div>
          ))}
        </div>

        {selectedEmployee && (
          <div style={styles.card}>
            <h3>Employee Details</h3>
            <p>Name: {selectedEmployee.name}</p>
            <p>Phone: {selectedEmployee.phone}</p>
            <p>Role: {selectedEmployee.role}</p>
          </div>
        )}

        <button style={styles.logout} onClick={() => setPage("login")}>
          Logout
        </button>
      </div>
    );
  }

  return null;
}

// ---------------- STYLES ----------------
const styles: { [key: string]: React.CSSProperties } = {
  loginContainer: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #4facfe, #00f2fe)",
  },
  page: {
    padding: "30px",
    fontFamily: "Arial",
  },
  card: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    maxWidth: "400px",
    margin: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  title: {
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    color: "gray",
  },
  heading: {
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  search: {
    padding: "10px",
    width: "100%",
    maxWidth: "400px",
    marginBottom: "20px",
  },
  primaryBtn: {
    padding: "10px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  secondaryBtn: {
    padding: "10px",
    background: "#6c757d",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  logout: {
    marginTop: "20px",
    padding: "10px",
    background: "black",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
  list: {
    display: "grid",
    gap: "10px",
  },
  listItem: {
    padding: "10px",
    background: "#f5f5f5",
    borderRadius: "5px",
    cursor: "pointer",
  },
};