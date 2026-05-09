import * as React from 'react';
import { DataGridPro as DataGrid } from '@mui/x-data-grid-pro';
import { Paper } from '@mui/material/';

const columns = [
  { field: 'companyName', headerName: 'ارکان بازار', width: 170 },
  { field: 'cnt', headerName: 'تعداد ورود', width: 30 },
  
];


const paginationModel = { page: 0, pageSize: 5 };

export default function DataTable(rows) {
  return (
    <Paper sx={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows.rows}
        columns={columns}
        initialState={{ pagination: { paginationModel } }}
        pageSizeOptions={[5, 10]}
        checkboxSelection
        sx={{ border: 0 }}
      />
    </Paper>
  );
}
