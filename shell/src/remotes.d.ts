declare module "dashboard/Dashboard" {
  import type { ComponentType } from "react";

  type DashboardProps = {
    user: {
      id: string;
      name: string;
      department: string;
    };
  };

  const Dashboard: ComponentType<DashboardProps>;

  export default Dashboard;
}

declare module "dashboard/DashboradStats" {
  import type { ComponentType } from "react";

  const DashboradStats: ComponentType;

  export default DashboradStats;
}

declare module "user/UserList" {
  import type { ComponentType } from "react";

  const UserList: ComponentType;

  export default UserList;
}
