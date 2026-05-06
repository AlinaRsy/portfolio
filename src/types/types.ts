export type sectionIdType = {
  id: string;
};
export type MenuItemType = {
  title: string;
  sectionId: string;
};
export type MenuItemsType = MenuItemType[];

export type NavigateFunctionType = {
  onNavigate: (sectionId: string) => void;
};