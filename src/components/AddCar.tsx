import React, { useState } from 'react';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button,
  TextField,
  Stack // Добавляем Stack для отступов
} from '@mui/material';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { carService } from '../api';
import type { Car } from '../types';

const AddCar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [car, setCar] = useState<Car>({
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    price: 0
  });

  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: (car: Car) => carService.addCar(car),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cars'] });
      handleClose();
    },
    onError: (err) => {
      console.error('Error adding car:', err);
    }
  });

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setCar({
      brand: '',
      model: '',
      year: new Date().getFullYear(),
      price: 0
    });
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setCar(prev => ({
      ...prev,
      [name]: name === 'year' || name === 'price' ? Number(value) : value
    }));
  };

  const handleSave = () => {
    mutate(car);
  };

  return (
    <>
      <Button variant="contained" onClick={handleClickOpen} sx={{ mb: 2 }}>
        + CREATE CAR
      </Button>
      
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>New Car</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Brand"
              name="brand"
              value={car.brand}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              label="Model"
              name="model"
              value={car.model}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              label="Year"
              name="year"
              type="number"
              value={car.year}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              label="Price"
              name="price"
              type="number"
              value={car.price}
              onChange={handleChange}
              fullWidth
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>CANCEL</Button>
          <Button onClick={handleSave} variant="contained">SAVE</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default AddCar;