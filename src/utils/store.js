/* RT Briscoe — localStorage data store
 * Simulates a backend database for the demo.
 * In production, replace with real API calls.
 */

const KEYS = {
  bookings: "rtb_bookings",
  transactions: "rtb_transactions",
  enquiries: "rtb_enquiries",
  customers: "rtb_customers",
  currentUser: "rtb_current_user",
};

/* ─── Bookings ─────────────────────────────────────────── */
export function getBookings() {
  return JSON.parse(localStorage.getItem(KEYS.bookings) || "[]");
}
export function saveBooking(booking) {
  const existing = getBookings();
  const id = `BKG-${Date.now()}`;
  const newBooking = {
    ...booking,
    id,
    createdAt: new Date().toISOString(),
    status: "Confirmed",
  };
  localStorage.setItem(
    KEYS.bookings,
    JSON.stringify([...existing, newBooking]),
  );
  return newBooking;
}
export function updateBookingStatus(id, status) {
  const bookings = getBookings().map((b) =>
    b.id === id ? { ...b, status } : b,
  );
  localStorage.setItem(KEYS.bookings, JSON.stringify(bookings));
}

/* ─── Transactions ─────────────────────────────────────── */
export function getTransactions() {
  return JSON.parse(localStorage.getItem(KEYS.transactions) || "[]");
}
export function saveTransaction(tx) {
  const existing = getTransactions();
  const newTx = {
    ...tx,
    id: `TXN-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem(KEYS.transactions, JSON.stringify([...existing, newTx]));
  return newTx;
}

/* ─── Enquiries ────────────────────────────────────────── */
export function getEnquiries() {
  return JSON.parse(localStorage.getItem(KEYS.enquiries) || "[]");
}
export function saveEnquiry(enquiry) {
  const existing = getEnquiries();
  const newEnq = {
    ...enquiry,
    id: `ENQ-${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: "New",
  };
  localStorage.setItem(KEYS.enquiries, JSON.stringify([...existing, newEnq]));
  return newEnq;
}
export function updateEnquiryStatus(id, status) {
  const enquiries = getEnquiries().map((e) =>
    e.id === id ? { ...e, status } : e,
  );
  localStorage.setItem(KEYS.enquiries, JSON.stringify(enquiries));
}

/* ─── Customers ────────────────────────────────────────── */
export function getCustomers() {
  return JSON.parse(localStorage.getItem(KEYS.customers) || "[]");
}
export function registerCustomer(customer) {
  const existing = getCustomers();
  if (existing.find((c) => c.email === customer.email)) return null; // duplicate
  const newCustomer = {
    ...customer,
    id: `CUST-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem(
    KEYS.customers,
    JSON.stringify([...existing, newCustomer]),
  );
  return newCustomer;
}
export function loginCustomer(email, password) {
  const customer = getCustomers().find(
    (c) => c.email === email && c.password === password,
  );
  if (customer)
    localStorage.setItem(KEYS.currentUser, JSON.stringify(customer));
  return customer || null;
}
export function getCurrentUser() {
  return JSON.parse(localStorage.getItem(KEYS.currentUser) || "null");
}
export function logoutCustomer() {
  localStorage.removeItem(KEYS.currentUser);
}

/* ─── Helpers ──────────────────────────────────────────── */
export function formatNaira(amount) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
  }).format(amount);
}
export function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
