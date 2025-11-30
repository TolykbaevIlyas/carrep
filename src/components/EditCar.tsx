import React, { useState } from 'react';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button,
  IconButton,
  TextField,
  Tooltip // Добавляем Tooltip
} from '@mui/material';
import { Edit } from '@mui/icons-material'; // Добавляем иконку Edit
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { carService } from '../api';
import type { Car } from '../types';

interface EditCarProps {
  carData: Car;
}

const EditCar: React.FC<EditCarProps> = ({ carData }) => {
  const [open, setOpen] = useState(false);
  const [car, setCar] = useState<Car>(carData);

  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: ({ id, car }: { id: number; car: Car }) => 
      carService.updateCar(id, car),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cars'] });
      handleClose();
    },
    onError: (err) => {
      console.error('Error updating car:', err);
    }
  });

  const handleClickOpen = () => {
    setCar(carData);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setCar(prev => ({
      ...prev,
      [name]: name === 'year' || name === 'price' ? Number(value) : value
    }));
  };

  const handleSave = () => {
    if (car.id) {
      mutate({ id: car.id, car });
    }
  };

  return (
    <>
      <Tooltip title="Edit car">
        <IconButton 
          aria-label="edit" 
          size="small" 
          onClick={handleClickOpen}
          color="primary"
        >
          <Edit fontSize="small" />
        </IconButton>
      </Tooltip>
      
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Car</DialogTitle>
        <DialogContent>
          <TextField
            label="Brand"
            name="brand"
            value={car.brand}
            onChange={handleChange}
            fullWidth
            margin="dense"
          />
          <TextField
            label="Model"
            name="model"
            value={car.model}
            onChange={handleChange}
            fullWidth
            margin="dense"
          />
          <TextField
            label="Year"
            name="year"
            type="number"
            value={car.year}
            onChange={handleChange}
            fullWidth
            margin="dense"
          />
          <TextField
            label="Price"
            name="price"
            type="number"
            value={car.price}
            onChange={handleChange}
            fullWidth
            margin="dense"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSave} variant="contained">Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default EditCar;