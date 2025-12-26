export interface Task {
    id: number;
    description: string;
    is_completed: boolean;
    user_id: number | null;
    guest_id: string | null;
    created_at: string;
    updated_at: string;
}

export type PaginatedTasks = {
  data: Task[];
  current_page: number;
  last_page: number;
  links: { url: string | null; label: string; active: boolean }[];
};
