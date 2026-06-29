import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";

export default function useNotifications(page = 1) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);

        const data = await fetchNotifications(page, 10);
        console.log(data);

        setNotifications(data.notifications || []);
        setTotalPages(data.totalPages || 1);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [page]);

  return {
    notifications,
    totalPages,
    loading,
    error,
  };
}