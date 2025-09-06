

export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

export const DataTable = <T,>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) => {
  if (loading) return <div className="p-4 text-center">Loading...</div>;
  if (data.length === 0) return <div className="p-4 text-center">No data found</div>;

  return (
    <div className="overflow-x-auto w-full">
      <table className="min-w-full divide-y divide-gray-200 border">
        <thead className="bg-gray-50">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-2 sm:px-4 py-2 text-left w-auto text-sm sm:text-base"
              >
                {col.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((row, idx) => (
            <tr key={idx} className="hover:bg-gray-100 cursor-pointer">
              {columns.map((col) => (
               <td
  key={col.key}
  className="px-2 sm:px-4 py-1 sm:py-2 text-sm sm:text-base"
>
  {String(row[col.dataIndex])}
</td>

              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};



