import React, { useState } from 'react';
import {
  Paper,
  TextField,
  Snackbar,
  Alert,
  IconButton,
  Box,
  Typography,
  Tooltip,
  Button,
  Stack
} from '@mui/material';
import { Delete } from '@mui/icons-material';
import { DataGrid, GridToolbar, type GridCellParams, type GridColDef } from '@mui/x-data-grid';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { carService } from '../api';
import type { Car } from '../types';
import AddCar from './AddCar';
import EditCar from './EditCar';
import type{ ValueFormatterParams } from 'ag-grid-community';

// Добавляем тип для props
type CarlistProps = {
  logOut?: () => void;
}

const CarTable: React.FC<CarlistProps> = ({ logOut }) => {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(5);
  const [filter, setFilter] = useState('');
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error'
  });

  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ['cars', page, pageSize, filter],
    queryFn: () => carService.getCars(page, pageSize, filter),
    retry: false // Не повторять запрос при 401 ошибке
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => carService.deleteCar(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cars'] });
      showSnackbar('Car deleted successfully!', 'success');
    },
    onError: (error: any) => {
      if (error.response?.status === 401) {
        showSnackbar('Session expired. Please login again.', 'error');
        if (logOut) logOut();
      } else {
        showSnackbar('Error deleting car', 'error');
      }
    }
  });

  const showSnackbar = (message: string, severity: 'success' | 'error') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleDelete = (id: number, brand: string, model: string) => {
    if (window.confirm(`Are you sure you want to delete ${brand} ${model}?`)) {
      deleteMutation.mutate(id);
    }
  };

  // Обработка ошибок аутентификации
  React.useEffect(() => {
    if (error) {
      const axiosError = error as any;
      if (axiosError.response?.status === 401) {
        showSnackbar('Session expired. Please login again.', 'error');
        if (logOut) logOut();
      }
    }
  }, [error, logOut]);

  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 80 },
    { field: 'brand', headerName: 'Brand', width: 150, flex: 1 },
    { field: 'model', headerName: 'Model', width: 150, flex: 1 },
    { field: 'year', headerName: 'Year', width: 100, flex: 1 },
    { 
      field: 'price', 
      headerName: 'Price', 
      width: 120, 
      flex: 1,
      valueFormatter: (params: ValueFormatterParams) => `$${params.value?.toLocaleString()}`
    },
    {
      field: 'edit',
      headerName: 'Edit',
      width: 80,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridCellParams) => (
        <EditCar carData={params.row as Car} />
      )
    },
    {
      field: 'delete',
      headerName: 'Delete',
      width: 80,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridCellParams) => (
        <Tooltip title="Delete car">
          <IconButton 
            aria-label="delete"
            size="small"
            onClick={() => handleDelete(params.row.id, params.row.brand, params.row.model)}
            color="error"
          >
            <Delete fontSize="small" />
          </IconButton>
        </Tooltip>
      )
    }
  ];

  if (isLoading) return <div>Loading cars...</div>;
  if (error) {
    const axiosError = error as any;
    if (axiosError.response?.status === 401) {
      return <div>Please login to access the car list</div>;
    }
    return <div>Error loading cars: {axiosError.message}</div>;
  }

  return (
    <Paper sx={{ p: 2 }}>
      {/* Header с кнопкой Logout */}
      <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h5">Car Database</Typography>
        <Stack direction="row" spacing={2} alignItems="center">
          <AddCar />
          {logOut && (
            <Button 
              variant="outlined" 
              color="secondary" 
              onClick={logOut}
            >
              Logout
            </Button>
          )}
        </Stack>
      </Box>

      {/* Фильтр */}
      <Box sx={{ mb: 2 }}>
        <TextField
          label="Filter by brand"
          value={filter}
          onChange={(e) => {
            setPage(0);
            setFilter(e.target.value);
          }}
          size="small"
          sx={{ width: 300 }}
        />
      </Box>

      {/* DataGrid */}
      <DataGrid
        rows={data?.data?.content || []}
        columns={columns}
        paginationMode="server"
        rowCount={data?.data?.totalElements || 0}
        pageSizeOptions={[5, 10, 20]}
        paginationModel={{ page, pageSize }}
        onPaginationModelChange={(model) => {
          setPage(model.page);
          setPageSize(model.pageSize);
        }}
        disableRowSelectionOnClick
        slots={{ toolbar: GridToolbar }}
        getRowId={(row) => row.id}
        autoHeight
        loading={isLoading}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert 
          severity={snackbar.severity} 
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Paper>
  );
};

export default CarTable;