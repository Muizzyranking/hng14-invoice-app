import { Route, Routes } from "react-router-dom";
import styles from "./App.module.css";
import InvoiceDetail from "./components/invoice/InvoiceDetail";
import InvoiceList from "./components/invoice/InvoiceList";
import Sidebar from "./components/layout/Sidebar";

const App = () => {
  return (
    <div className={styles.app}>
      <Sidebar />
      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<InvoiceList />} />
          <Route path="/invoices/:id" element={<InvoiceDetail />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
