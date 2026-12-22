
import API from './studentapi';

// Register user
export const registerUser = (formData) => {
    return API.post('/auth/register', formData);
};

// Login user
export const loginUser = (userData) => {
    return API.post('/auth/login', userData);
};
