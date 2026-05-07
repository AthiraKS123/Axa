import axiosInstance from "./axiosInstance";

// ✅ ALL leaves
export const fetchDriverLeaves = async () => {
  const res = await axiosInstance.get("/admin/driver-leaves/pending/");
  return res.data;
};

// ✅ APPROVED leaves
export const fetchApprovedLeaves = async () => {
  const res = await axiosInstance.get("/admin/driver-leaves/approved/");
  return res.data;
};

// ✅ REJECTED leaves
export const fetchRejectedLeaves = async () => {
  const res = await axiosInstance.get("/admin/driver-leaves/rejected/");
  return res.data;
};

// ✅ APPROVE
export const approveDriverLeave = async (id, payload) => {
  const res = await axiosInstance.patch(
    `/admin/driver-leave/${id}/approve/`,
    payload
  );
  return res.data;
};

// ✅ REJECT
export const rejectDriverLeave = async (id) => {
  const res = await axiosInstance.patch(
    `/admin/driver-leave/${id}/reject/`
  );
  return res.data;
};

// ✅ TRANSACTIONS REPORT
export const fetchTransactionsReport = async () => {
  const res = await axiosInstance.get("/admin/transactions/");
  return res.data;
};

export const fetchTransactionById = async (id) => {
  const res = await axiosInstance.get(`/admin/transactions/${id}/`);
  return res.data;
};