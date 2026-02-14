import Link from "next/link";
import React from "react";

function Layout({ children }) {
  return (
    <>
      <header className="header">
        <h2>Mohandes Ghanbari || CRM-Project </h2>
        <Link href="add-customer">Add to customer</Link>
      </header>

      <div className="main">{children}</div>

      <footer className="footer">
        <a href="/" target="_blank" rel="noreferrer"></a>
        Mohandes Mohammad Ghanbari || Senior Front End Develope &copy;
      </footer>
    </>
  );
}

export default Layout;
