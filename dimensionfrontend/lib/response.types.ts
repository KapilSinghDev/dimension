import {
  issue_status_enum,
  IssueLabel_enums,
  IssuePriority_enums,
  project_health_enum,
  project_priority_enum,
  project_status_enum,
} from "./enums";

export interface userResponseinterface {
  user_id: number;
  firstname: string;
  lastname: string;
  email: string;
  created_at: Date;
  picture?: string | null;
  role?: string | null;
}
export interface ProjectApiItem {
  id: number;
  title: string;
  description: string;
  taget_date: string;
  create_date: string;
  health: "on-track" | "at-risk" | "off-track";
  status: "backlog" | "in-progress" | "completed";
  priority: string;
  issues: IssueItems[];
  created_by?: userResponseinterface;
}

export interface IssueItems {
  issue_id: number;
  title: string;
  description?: string;
  // label?: IssueLabel_enums | null;
  lable?: IssueLabel_enums | null;
  created_at: Date;
  created_by: number;
  deadline: Date;
  priority: string;
  status: string;
  issue_updates?: UpdatesResponseInterface[];
  project?: ProjectApiItem; //changed;
}
export interface ProjectBatchResponse {
  projects: ProjectApiItem[];
}

export interface UpdatesResponseInterface {
  update_id: number;
  update_time: Date;
  update_comment: string;
  update_asset?: string;
}
export interface IssueResponseInterface {
  issue_id: number;
  title: string;
  description: string;
  label: IssueLabel_enums;
  created_at: Date;
  created_by: number;
  deadline: Date;
  priority: IssuePriority_enums;
  status: issue_status_enum;
  issue_updates: UpdatesResponseInterface[];
}
export interface ProjectOverviewResponse {
  id: number;
  tittle: string;
  description: string;
  create_date: Date;
  taget_date: Date;
  health: project_health_enum;
  status: project_status_enum;
  priority: project_priority_enum;
  issues: IssueResponseInterface[];
  created_by?: userResponseinterface;
}

export interface ResourceResponse {
  resource_id: string;
  resource_name: string;
  resource_image: string;
  resource_content: string;
  resource_made_by: userResponseinterface;
  resource_for?: ProjectApiItem;
}

export interface ProjectOptionResponse {
  id: number;
  title: string;
}

export interface TeamListItem {
  team_id: string;
  name: string;
  status: string;
  timezone: string | null;
  memberCount: number;
  issueCount: number;
}

export interface TeamListResponse {
  data: TeamListItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface teamListresponse {
  id: string;
  name: string;
}
