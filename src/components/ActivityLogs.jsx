import React, { useEffect, memo, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchActivityLogs } from "../store/activitySlice";

const ActivityLogs = memo(function ActivityLogs() {
  const dispatch = useDispatch();
  const { logs, loading, error } = useSelector((state) => state.activity);

  useEffect(() => {
    dispatch(fetchActivityLogs());
  }, [dispatch]);

  const tableRows = useMemo(
    () =>
      logs.map((log) => (
        <tr key={log.id}>
          <td>{log.user}</td>
          <td>{log.action}</td>
          <td>{log.time}</td>
        </tr>
      )),
    [logs]
  );

  if (loading) return <div className="loading-state">Loading activity logs...</div>;
  if (error) return <div className="error-state">Error: {error}</div>;

  return (
    <div className="activity-logs">
      <h2>Activity Logs</h2>
      <table>
        <thead>
          <tr>
            <th>User</th>
            <th>Action</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>{tableRows}</tbody>
      </table>
    </div>
  );
});

export default ActivityLogs;