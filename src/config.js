import Conf from 'conf';

const config = new Conf({
  projectName: 'ktmcp-bikewise'
});

export function getConfig() {
  return {
    baseUrl: config.get('baseUrl', 'https://bikewise.org/api/v2')
  };
}

export function setConfig(key, value) {
  config.set(key, value);
}

export function isConfigured() {
  return true; // BikeWise API is public, no API key required
}
