type notify = {
  id: string;
  status: "success" | "error" | "warning";
  message: string;
  dismissible?: boolean;
};
export type { notify };
