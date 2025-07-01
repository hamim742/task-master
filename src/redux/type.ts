export interface ITask {
  _id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  isCompleted: boolean;
  assignTo: {
    _id: string;
    name: string;
    email: string;
  };
}

export interface IUser {
  _id: string;
  name: string;
  email: string;
}
