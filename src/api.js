import axios from 'axios';
const BASE_URL = 'http://localhost:3500'

export const getAllEmployees = async (search = '', page = 1, limit = 5) => {
    const url = `${BASE_URL}/employee/getall/?search=${search}&page=${page}&limit=${limit}`;
    try {
        const options = {
            method: 'GET',
           'Content-Type': 'application/json',
         }
         const data = await axios(url, options);
            return data;
        }catch (error) {
        return { error: error.message || 'Error fetching employees' };
    }
}
export const addEmployee = async (employeeData) => {
  const url = "http://localhost:3500/employee/create";
  try {
    const response = await axios.post(url, employeeData); // do NOT set Content-Type manually
    return response.data;
  } catch (error) {
    throw error;
  }
}
    

export const updateEmployee = async (id, employeeData) => {
  const url = `http://localhost:3500/employee/update/${id}`;
  try {
    const response = await axios.put(url, employeeData);
    return response.data;
  } catch (error) {
    throw error;
  }
};
export const deleteEmployee = async (id) => {
  const url = `http://localhost:3500/employee/delete/${id}`;
  try {
    const response = await axios.delete(url); // No need for employeeData
    return response.data;
  } catch (error) {
    throw error;
  }
};
export const fetchEmployee = async (id) => {
  const url = `http://localhost:3500/employee/details/${id}`;
  try {
    const response = await axios.get(url); // No need for employeeData
    return response.data;
  } catch (error) {
    throw error;
  }
};
