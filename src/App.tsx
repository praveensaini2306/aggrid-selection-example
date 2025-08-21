import './App.css'
import React, { useRef, useState, useCallback, useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import type {
  ColDef,
  GridReadyEvent,
  SelectionChangedEvent,
  RowClickedEvent,
} from "ag-grid-community";

const App: React.FC = () => {
  const gridRef = useRef<AgGridReact<any>>(null);
  const [selectedCount, setSelectedCount] = useState(0);

  // ✅ Generate 5000 records
  const [rowData] = useState(() =>
    Array.from({ length: 5000 }, (_, i) => ({
      id: i + 1,
      name: `Person ${i + 1}`,
      age: 20 + (i % 50),
    }))
  );

  const [columnDefs] = useState<ColDef[]>([
    {
      checkboxSelection: true,
      headerCheckboxSelection: false,
      width: 24,
    },
    {
      field: "id",
      headerName: "ID",
      width: 80,
    },
    { field: "name" },
    { field: "age" },
  ]);

  /** Handle checkbox selection changes */
  const onSelectionChanged = useCallback((event: SelectionChangedEvent) => {
    const api = event.api;
    const selectedNodes = api.getSelectedNodes();
    setSelectedCount(selectedNodes.length);

    // ✅ Disable extra checkboxes when 2 are selected
    api.forEachNode((node) => {
      if (!node.isSelected()) {
        node.setRowSelectable(selectedNodes.length < 2);
      }
    });
  }, []);

  /** Handle row clicks (not checkbox) */
  const onRowClicked = useCallback((event: RowClickedEvent) => {
    const api = event.api;
    api.deselectAll();
    event.node.setSelected(true);
  }, []);

  /** Reset checkbox availability on grid ready */
  const onGridReady = useCallback((params: GridReadyEvent) => {
    params.api.forEachNode((node) => node.setRowSelectable(true));
  }, []);

  // ✅ Grid options (memoized for perf)
  const gridOptions = useMemo(
    () => ({
      rowSelection: "multiple",
      suppressRowClickSelection: true,
      enableCellTextSelection: true,
      ensureDomOrder: true,
      suppressMovableColumns: true,
    }),
    []
  );

  return (
    <div className="ag-theme-alpine" style={{ height: 500, width: "800px" }}>
      <AgGridReact
        ref={gridRef}
        rowData={rowData}
        columnDefs={columnDefs}
        gridOptions={gridOptions}
        onGridReady={onGridReady}
        onSelectionChanged={onSelectionChanged}
        onRowClicked={onRowClicked}
        enableCellTextSelection={true}   // ✅ allow text selection
        ensureDomOrder={true}            // ✅ keep DOM order for better copy-paste
        suppressMovableColumns={true} 
        rowHeight={21}
      />
    </div>
  );
};

export default App
