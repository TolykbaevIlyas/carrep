import React from 'react';
import { TextField } from '@mui/material';
import type { Car } from '../types';


interface DialogFormProps {
  car: Car;
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const CarDialogContent: React.FC<DialogFormProps> = ({ car, handleChange }) => {
  return (
    <>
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
        label="Color"
        name="color"
        value={car.color}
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
    </>
  );
};

export default CarDialogContent;