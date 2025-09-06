import type { Meta, StoryObj } from "@storybook/react";
import { DataTable } from "./DataTable";
import type { Column, DataTableProps } from "./DataTable.types";

// Example columns
const columns: Column<{ name: string; age: number }>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
];

// Example data
const data = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 28 },
];

// ✅ Wrapper to explicitly type DataTable
const TypedDataTable = (props: DataTableProps<{ name: string; age: number }>) => (
  <DataTable {...props} />
);

// Meta using the wrapper (no generics here)
const meta: Meta<typeof TypedDataTable> = {
  title: "Components/DataTable",
  component: TypedDataTable,
  argTypes: {
    loading: { control: "boolean" },
    selectable: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof TypedDataTable>;

// Default story
export const Default: Story = {
  args: {
    data,
    columns,
    loading: false,
    selectable: false,
  },
};

// Loading story
export const Loading: Story = {
  args: {
    data: [],
    columns,
    loading: true,
    selectable: false,
  },
};

// Selectable story
export const Selectable: Story = {
  args: {
    data,
    columns,
    loading: false,
    selectable: true,
  },
};





