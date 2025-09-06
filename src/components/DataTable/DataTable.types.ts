// DataTable.types.ts

// Column definition
export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean; // optional for sorting
}

// Props for DataTable
export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean; // optional for row selection
}


