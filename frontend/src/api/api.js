import http from './http';

export const loginUser = async (payload) => {
  const { data } = await http.post('/auth/login', payload);
  return data;
};

export const getStudios = async () => {
  const { data } = await http.get('/studios');
  return data;
};

export const createStudio = async (payload) => {
  const { data } = await http.post('/studios', payload);
  return data;
};

export const updateStudio = async (id, payload) => {
  const { data } = await http.put(`/studios/${id}`, payload);
  return data;
};

export const deleteStudio = async (id) => {
  await http.delete(`/studios/${id}`);
};

export const getTimeSlots = async () => {
  const { data } = await http.get('/timeslots');
  return data;
};

export const createTimeSlot = async (payload) => {
  const { data } = await http.post('/timeslots', payload);
  return data;
};

export const updateTimeSlot = async (id, payload) => {
  const { data } = await http.put(`/timeslots/${id}`, payload);
  return data;
};

export const deleteTimeSlot = async (id) => {
  await http.delete(`/timeslots/${id}`);
};

export const getClients = async () => {
  const { data } = await http.get('/clients');
  return data;
};

export const getBookings = async (date) => {
  const { data } = await http.get('/bookings', {
    params: date ? { date } : {},
  });
  return data;
};

export const getOccupiedSlots = async (studioId, date) => {
  const { data } = await http.get('/bookings/occupied', {
    params: { studioId, date },
  });
  return data;
};

export const createBooking = async (payload) => {
  const { data } = await http.post('/bookings', payload);
  return data;
};

export const deleteBooking = async (id) => {
  await http.delete(`/bookings/${id}`);
};
