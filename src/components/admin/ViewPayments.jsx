import React, { useEffect, useMemo, useState } from "react";
import api from "../context/api/api";

const ViewPayments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [methodFilter, setMethodFilter] = useState("all");
  const [selectedPayment, setSelectedPayment] = useState(null);

  
  const fetchPayments = async () => {
    try {
      setLoading(true);
      setError("");
      
      const response = await api.get("payments/payments/");
      console.log(response.data)
      setPayments(response.data)

    } catch (err) {
      console.error(err);
      setError("Unable to load payments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  
  const formatMoney = (amount) => {
    return new Intl.NumberFormat("en-KE", {
      style: "currency",
      currency: "KES",
      minimumFractionDigits: 2,
    }).format(Number(amount || 0));
  };

  // =========================
  // FORMAT DATE
  // =========================
  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleString("en-KE", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  // =========================
  // FILTER PAYMENTS
  // =========================
  const filteredPayments = useMemo(() => {
    return payments.filter((payment) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        String(payment.id).includes(searchText) ||
        String(payment.order).includes(searchText) ||
        payment.customer_name?.toLowerCase().includes(searchText) ||
        payment.customer_email?.toLowerCase().includes(searchText) ||
        payment.transaction_id?.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "all" ||
        payment.status?.toLowerCase() === statusFilter;

      const matchesMethod =
        methodFilter === "all" ||
        payment.method?.toLowerCase() === methodFilter;

      return matchesSearch && matchesStatus && matchesMethod;
    });
  }, [payments, search, statusFilter, methodFilter]);

  // =========================
  // STATUS COLOR
  // =========================
  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "paid":
        return {
          background: "#dcfce7",
          color: "#166534",
        };

      case "processing":
        return {
          background: "#fef3c7",
          color: "#92400e",
        };

      case "pending":
        return {
          background: "#dbeafe",
          color: "#1d4ed8",
        };

      case "failed":
        return {
          background: "#fee2e2",
          color: "#991b1b",
        };

      case "cancelled":
        return {
          background: "#f1f5f9",
          color: "#475569",
        };

      case "refunded":
        return {
          background: "#ede9fe",
          color: "#6d28d9",
        };

      default:
        return {
          background: "#f1f5f9",
          color: "#475569",
        };
    }
  };

  // =========================
  // PAYMENT METHOD ICON
  // =========================
  const getPaymentIcon = (method) => {
    switch (method?.toLowerCase()) {
      case "mpesa":
        return "📱";

      case "card":
        return "💳";

      case "cash":
        return "💵";

      default:
        return "💰";
    }
  };


  const totalPayments = payments.length;

  const paidPayments = payments.filter(
    (payment) => payment.status === "paid"
  ).length;

  const processingPayments = payments.filter(
    (payment) => payment.status === "pending"
  ).length;

  const failedPayments = payments.filter(
    (payment) => payment.status === "failed"
  ).length;

  const totalRevenue = payments
    .filter((payment) => payment.status === "paid")
    .reduce(
      (total, payment) => total + Number(payment.amount || 0),
      0
    );

  // =========================
  // LOADING
  // =========================
  if (loading) {
    return (
      <div style={styles.loading}>
        <div className="spinner"></div>
        <p>Loading payments...</p>

        <style>{`
          .spinner {
            width: 35px;
            height: 35px;
            border: 4px solid #e5e7eb;
            border-top: 4px solid #2563eb;
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
          }

          @keyframes spin {
            to {
              transform: rotate(360deg);
            }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div style={styles.container}>

      
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Payments</h1>

          <p style={styles.subtitle}>
            View customer payments and payment status
          </p>
        </div>

        <button
          style={styles.refreshButton}
          onClick={fetchPayments}
        >
          ↻ Refresh
        </button>
      </div>

      
      {error && (
        <div style={styles.error}>
          ⚠️ {error}
        </div>
      )}

      
      <div style={styles.statsContainer}>

        <div style={styles.statCard}>
          <div style={styles.statIcon}>💰</div>

          <div>
            <p style={styles.statLabel}>Total Payments</p>
            <h2 style={styles.statValue}>{totalPayments}</h2>
          </div>
        </div>

        <div style={styles.statCard}>
          <div
            style={{
              ...styles.statIcon,
              background: "#dcfce7",
            }}
          >
            ✓
          </div>

          <div>
            <p style={styles.statLabel}>Paid</p>
            <h2 style={styles.statValue}>{paidPayments}</h2>
          </div>
        </div>

        <div style={styles.statCard}>
          <div
            style={{
              ...styles.statIcon,
              background: "#fef3c7",
            }}
          >
            ⏳
          </div>

          <div>
            <p style={styles.statLabel}>Processing</p>
            <h2 style={styles.statValue}>
              {processingPayments}
            </h2>
          </div>
        </div>

        <div style={styles.statCard}>
          <div
            style={{
              ...styles.statIcon,
              background: "#fee2e2",
            }}
          >
            ✕
          </div>

          <div>
            <p style={styles.statLabel}>Failed</p>
            <h2 style={styles.statValue}>{failedPayments}</h2>
          </div>
        </div>

        <div style={styles.statCard}>
          <div
            style={{
              ...styles.statIcon,
              background: "#ede9fe",
            }}
          >
            💵
          </div>

          <div>
            <p style={styles.statLabel}>Revenue</p>
            <h2 style={styles.statValue}>
              {formatMoney(totalRevenue)}
            </h2>
          </div>
        </div>

      </div>

      
      <div style={styles.filterContainer}>

        <input
          type="text"
          placeholder="Search customer, order, payment..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.searchInput}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={styles.select}
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="paid">Paid</option>
          <option value="failed">Failed</option>
          <option value="cancelled">Cancelled</option>
          <option value="refunded">Refunded</option>
        </select>

        <select
          value={methodFilter}
          onChange={(e) => setMethodFilter(e.target.value)}
          style={styles.select}
        >
          <option value="all">All Methods</option>
          <option value="mpesa">M-Pesa</option>
          <option value="card">Card</option>
          <option value="cash">Cash</option>
        </select>

      </div>

      {/* Tables */}
      <div style={styles.tableContainer}>

        <div style={styles.tableHeader}>
          <div>
            <h2 style={styles.tableTitle}>
              Payment Transactions
            </h2>

            <p style={styles.tableSubtitle}>
              {filteredPayments.length} payment
              {filteredPayments.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {filteredPayments.length === 0 ? (
          <div style={styles.empty}>
            <div style={{ fontSize: "45px" }}>💳</div>

            <h3>No payments found</h3>

            <p>
              There are no payments matching your search.
            </p>
          </div>
        ) : (
          <div style={styles.tableWrapper}>
            <table style={styles.table}>

              <thead>
                <tr>
                  <th style={styles.th}>Payment</th>
                  <th style={styles.th}>Customer</th>
                  <th style={styles.th}>Order</th>
                  <th style={styles.th}>Method</th>
                  <th style={styles.th}>Amount</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th}>Date</th>
                  <th style={styles.th}>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredPayments.map((payment) => (
                  <tr key={payment.id}>

                    {/* PAYMENT */}
                    <td style={styles.td}>
                      <strong>
                        #{payment.id}
                      </strong>

                      {payment.transaction_id && (
                        <div style={styles.smallText}>
                          {payment.transaction_id}
                        </div>
                      )}
                    </td>

                    {/* CUSTOMER */}
                    <td style={styles.td}>
                      <strong>
                        {payment.customer_name ||
                          "Unknown customer"}
                      </strong>

                      <div style={styles.smallText}>
                        {payment.customer_email ||
                          "No email"}
                      </div>
                    </td>

                    {/* ORDER */}
                    <td style={styles.td}>
                      <strong>
                        Order #{payment.order}
                      </strong>

                      <div style={styles.smallText}>
                        {payment.order_status ||
                          "Unknown"}
                      </div>
                    </td>

                    {/* METHOD */}
                    <td style={styles.td}>
                      <div style={styles.method}>
                        <span>
                          {getPaymentIcon(payment.method)}
                        </span>

                        <span>
                          {payment.method?.toUpperCase()}
                        </span>
                      </div>
                    </td>

                    {/* AMOUNT */}
                    <td style={styles.td}>
                      <strong>
                        {formatMoney(payment.amount)}
                      </strong>
                    </td>

                    {/* STATUS */}
                    <td style={styles.td}>
                      <span
                        style={{
                          ...styles.status,
                          ...getStatusStyle(payment.status),
                        }}
                      >
                        ● {payment.status}
                      </span>
                    </td>

                    {/* DATE */}
                    <td style={styles.td}>
                      {formatDate(payment.created_at)}
                    </td>

                    {/* ACTION */}
                    <td style={styles.td}>
                      <button
                        style={styles.viewButton}
                        onClick={() =>
                          setSelectedPayment(payment)
                        }
                      >
                        View
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}

      </div>

      {/* Tables */}
      {selectedPayment && (
        <div
          style={styles.modalOverlay}
          onClick={() => setSelectedPayment(null)}
        >
          <div
            style={styles.modal}
            onClick={(e) => e.stopPropagation()}
          >

            <div style={styles.modalHeader}>
              <div>
                <h2>
                  Payment #{selectedPayment.id}
                </h2>

                <p style={styles.subtitle}>
                  Complete payment information
                </p>
              </div>

              <button
                style={styles.closeButton}
                onClick={() =>
                  setSelectedPayment(null)
                }
              >
                ×
              </button>
            </div>

            <div style={styles.modalBody}>

              {/* STATUS */}
              <div style={styles.modalStatus}>
                <span>Payment Status</span>

                <span
                  style={{
                    ...styles.status,
                    ...getStatusStyle(
                      selectedPayment.status
                    ),
                  }}
                >
                  ● {selectedPayment.status}
                </span>
              </div>

              {/* CUSTOMER */}
              <div style={styles.section}>
                <h3>👤 Customer</h3>

                <div style={styles.detailGrid}>

                  <Detail
                    label="Customer Name"
                    value={
                      selectedPayment.customer_name ||
                      "Unknown"
                    }
                  />

                  <Detail
                    label="Email"
                    value={
                      selectedPayment.customer_email ||
                      "No email"
                    }
                  />

                </div>
              </div>

              {/* ORDER */}
              <div style={styles.section}>
                <h3>🛒 Order</h3>

                <div style={styles.detailGrid}>

                  <Detail
                    label="Order Number"
                    value={`#${selectedPayment.order}`}
                  />

                  <Detail
                    label="Order Total"
                    value={formatMoney(
                      selectedPayment.order_total
                    )}
                  />

                  <Detail
                    label="Order Status"
                    value={
                      selectedPayment.order_status ||
                      "Unknown"
                    }
                  />

                </div>
              </div>

              {/* PAYMENT */}
              <div style={styles.section}>
                <h3>💳 Payment Information</h3>

                <div style={styles.detailGrid}>

                  <Detail
                    label="Payment Method"
                    value={
                      selectedPayment.method?.toUpperCase()
                    }
                  />

                  <Detail
                    label="Amount"
                    value={formatMoney(
                      selectedPayment.amount
                    )}
                  />

                  <Detail
                    label="Transaction ID"
                    value={
                      selectedPayment.transaction_id ||
                      "Not available"
                    }
                  />

                  <Detail
                    label="Checkout Request ID"
                    value={
                      selectedPayment.checkout_request_id ||
                      "Not available"
                    }
                  />

                  <Detail
                    label="Merchant Request ID"
                    value={
                      selectedPayment.merchant_request_id ||
                      "Not available"
                    }
                  />

                </div>
              </div>

              {/* PAYMENT RESPONSE */}
              {selectedPayment.result_desc && (
                <div style={styles.responseBox}>
                  <strong>Payment Response</strong>

                  <p>
                    {selectedPayment.result_desc}
                  </p>
                </div>
              )}

              {/* DATES */}
              <div style={styles.section}>
                <h3>🕐 Timeline</h3>

                <div style={styles.detailGrid}>

                  <Detail
                    label="Created"
                    value={formatDate(
                      selectedPayment.created_at
                    )}
                  />

                  <Detail
                    label="Paid At"
                    value={
                      selectedPayment.paid_at
                        ? formatDate(
                            selectedPayment.paid_at
                          )
                        : "Not paid"
                    }
                  />

                  <Detail
                    label="Updated"
                    value={formatDate(
                      selectedPayment.updated_at
                    )}
                  />

                </div>
              </div>

            </div>

            <div style={styles.modalFooter}>
              <button
                style={styles.closeModalButton}
                onClick={() =>
                  setSelectedPayment(null)
                }
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

const Detail = ({ label, value }) => {
  return (
    <div>
      <p style={styles.detailLabel}>{label}</p>

      <p style={styles.detailValue}>
        {value || "-"}
      </p>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f8fafc",
    padding: "30px",
    fontFamily:
      "Arial, Helvetica, sans-serif",
    color: "#0f172a",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px",
  },

  title: {
    margin: 0,
    fontSize: "30px",
    fontWeight: "700",
  },

  subtitle: {
    margin: "6px 0 0",
    color: "#64748b",
    fontSize: "14px",
  },

  refreshButton: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "11px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
  },

  error: {
    background: "#fee2e2",
    color: "#991b1b",
    padding: "14px",
    borderRadius: "8px",
    marginBottom: "20px",
  },

  statsContainer: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(190px, 1fr))",
    gap: "15px",
    marginBottom: "25px",
  },

  statCard: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "18px",
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },

  statIcon: {
    width: "45px",
    height: "45px",
    borderRadius: "10px",
    background: "#dbeafe",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "20px",
  },

  statLabel: {
    margin: 0,
    color: "#64748b",
    fontSize: "13px",
  },

  statValue: {
    margin: "5px 0 0",
    fontSize: "21px",
  },

  filterContainer: {
    background: "#fff",
    padding: "15px",
    borderRadius: "12px",
    border: "1px solid #e2e8f0",
    display: "flex",
    gap: "12px",
    marginBottom: "20px",
    flexWrap: "wrap",
  },

  searchInput: {
    flex: 1,
    minWidth: "250px",
    padding: "11px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    outline: "none",
  },

  select: {
    padding: "11px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    background: "#fff",
    cursor: "pointer",
  },

  tableContainer: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    overflow: "hidden",
  },

  tableHeader: {
    padding: "20px",
    borderBottom: "1px solid #e2e8f0",
  },

  tableTitle: {
    margin: 0,
    fontSize: "18px",
  },

  tableSubtitle: {
    margin: "5px 0 0",
    color: "#64748b",
    fontSize: "13px",
  },

  tableWrapper: {
    overflowX: "auto",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: "1050px",
  },

  th: {
    textAlign: "left",
    padding: "14px",
    background: "#f8fafc",
    color: "#64748b",
    fontSize: "12px",
    textTransform: "uppercase",
  },

  td: {
    padding: "15px 14px",
    borderTop: "1px solid #f1f5f9",
    fontSize: "13px",
    verticalAlign: "middle",
  },

  smallText: {
    color: "#64748b",
    fontSize: "11px",
    marginTop: "4px",
  },

  method: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    fontWeight: "600",
  },

  status: {
    display: "inline-flex",
    padding: "6px 10px",
    borderRadius: "20px",
    fontSize: "11px",
    fontWeight: "700",
    textTransform: "capitalize",
  },

  viewButton: {
    border: "1px solid #2563eb",
    background: "#eff6ff",
    color: "#2563eb",
    padding: "7px 12px",
    borderRadius: "7px",
    cursor: "pointer",
    fontWeight: "600",
  },

  empty: {
    textAlign: "center",
    padding: "60px 20px",
    color: "#64748b",
  },

  loading: {
    minHeight: "70vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "#64748b",
  },

  modalOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0, 0, 0, 0.55)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    zIndex: 1000,
  },

  modal: {
    background: "#fff",
    width: "100%",
    maxWidth: "700px",
    maxHeight: "90vh",
    overflowY: "auto",
    borderRadius: "14px",
    boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
  },

  modalHeader: {
    padding: "20px",
    borderBottom: "1px solid #e2e8f0",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  closeButton: {
    width: "35px",
    height: "35px",
    border: "none",
    borderRadius: "50%",
    background: "#f1f5f9",
    fontSize: "24px",
    cursor: "pointer",
  },

  modalBody: {
    padding: "20px",
  },

  modalStatus: {
    background: "#f8fafc",
    padding: "15px",
    borderRadius: "8px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  section: {
    borderTop: "1px solid #e2e8f0",
    paddingTop: "18px",
    marginTop: "18px",
  },

  detailGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "18px",
  },

  detailLabel: {
    color: "#64748b",
    fontSize: "11px",
    textTransform: "uppercase",
    fontWeight: "600",
    marginBottom: "4px",
  },

  detailValue: {
    fontSize: "14px",
    fontWeight: "600",
    wordBreak: "break-word",
  },

  responseBox: {
    background: "#f8fafc",
    padding: "15px",
    borderRadius: "8px",
    marginTop: "20px",
    fontSize: "13px",
  },

  modalFooter: {
    borderTop: "1px solid #e2e8f0",
    padding: "15px 20px",
    display: "flex",
    justifyContent: "flex-end",
  },

  closeModalButton: {
    background: "#0f172a",
    color: "#fff",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default ViewPayments;