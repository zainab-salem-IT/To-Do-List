export type Category = "family" | "work" | "intertainment" | "study";

export interface Task {
  id: number;
  title: string;
  category: Category;
  description: string;
  done: boolean;
}
