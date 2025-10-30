

export interface Side{
  selectedCategory:string;
  onslectedCategory: (category : string | null)=> void;
  hideDone:boolean;
  onToggleHideDone: ()=> void;
}