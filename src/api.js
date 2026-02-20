import axios from 'axios';
import { getConfig } from './config.js';

function getClient() {
  const { baseUrl } = getConfig();
  return axios.create({
    baseURL: baseUrl,
    headers: {
      'Content-Type': 'application/json'
    }
  });
}

export async function searchIncidents(params = {}) {
  const client = getClient();
  const response = await client.get('/incidents', { params });
  return response.data;
}

export async function getIncident(id) {
  const client = getClient();
  const response = await client.get(`/incidents/${id}`);
  return response.data;
}

export async function searchLocations(params = {}) {
  const client = getClient();
  const response = await client.get('/locations', { params });
  return response.data;
}

export async function getLocation(id) {
  const client = getClient();
  const response = await client.get(`/locations/${id}`);
  return response.data;
}
