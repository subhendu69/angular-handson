export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}
export interface tableColumn {
  name: string;
  field: string;
}
export interface tableAction {
  name: string;
  icon: string;
  color: string;
  onClick: (row: any) => void;
}
