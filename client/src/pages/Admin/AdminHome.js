import React from "react";
import Layout from "../../components/shared/Layout/Layout";
import { useSelector } from "react-redux";

const AdminHome = () => {
  const { user } = useSelector((state) => state.auth);
  return (
    <Layout>
      <div className="container">
        <div className="d-felx flex-column mt-4">
          <h1>
            Welcome Admin <i className="text-success">{user?.name}</i>
          </h1>
          <h3>Manage Blood Bank App </h3>
          <hr />
          <p>
            As an administrator of the Blood Bank Management System, you have
            full access to all features and controls. From this dashboard, you
            can view and manage the donor list, hospital directory, and partner
            organizations. You also have the ability to oversee blood inventory,
            handle donation requests, and ensure smooth coordination between all
            entities involved. Use this platform to efficiently monitor and
            manage the operations of the entire blood bank network. In addition,
            you can track donor eligibility, monitor donation frequencies, and
            send notifications or reminders for upcoming donation schedules. The
            system also allows you to validate hospital requests, allocate blood
            units based on urgency and availability, and maintain transparency
            in blood distribution. You can generate comprehensive reports and
            analytics to assess performance, identify shortages, and support
            data-driven decision-making. Whether it's organizing donation camps,
            approving new users, or maintaining compliance with medical
            regulations, every administrative function is at your fingertips to
            ensure a reliable and life-saving blood supply chain.
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default AdminHome;
