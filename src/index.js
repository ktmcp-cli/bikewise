import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { getConfig, setConfig } from './config.js';
import {
  searchIncidents,
  getIncident,
  searchLocations,
  getLocation
} from './api.js';

const program = new Command();

function printSuccess(message) {
  console.log(chalk.green('✓') + ' ' + message);
}

function printError(message) {
  console.error(chalk.red('✗') + ' ' + message);
}

function printTable(data, columns) {
  if (!data || data.length === 0) {
    console.log(chalk.yellow('No results found.'));
    return;
  }

  const widths = {};
  columns.forEach(col => {
    widths[col.key] = col.label.length;
    data.forEach(row => {
      const val = String(col.format ? col.format(row[col.key], row) : (row[col.key] ?? ''));
      if (val.length > widths[col.key]) widths[col.key] = val.length;
    });
    widths[col.key] = Math.min(widths[col.key], 40);
  });

  const header = columns.map(col => col.label.padEnd(widths[col.key])).join('  ');
  console.log(chalk.bold(chalk.cyan(header)));
  console.log(chalk.dim('─'.repeat(header.length)));

  data.forEach(row => {
    const line = columns.map(col => {
      const val = String(col.format ? col.format(row[col.key], row) : (row[col.key] ?? ''));
      return val.padEnd(widths[col.key]);
    }).join('  ');
    console.log(line);
  });
}

// ============================================================
// Commands
// ============================================================

program
  .name('bikewise')
  .description('BikeWise CLI - bicycle incident tracking')
  .version('1.0.0');

// Config command
program
  .command('config')
  .description('Configure BikeWise CLI settings')
  .option('--base-url <url>', 'Set API base URL')
  .option('--show', 'Show current configuration')
  .action(async (options) => {
    try {
      if (options.show) {
        const config = getConfig();
        console.log(JSON.stringify(config, null, 2));
        return;
      }

      if (options.baseUrl) {
        setConfig('baseUrl', options.baseUrl);
        printSuccess(`Base URL set to: ${options.baseUrl}`);
      }
    } catch (error) {
      printError(error.message);
      process.exit(1);
    }
  });

// Search incidents
program
  .command('incidents')
  .description('Search bicycle incidents')
  .option('--proximity <lat,lng>', 'Search near coordinates (lat,lng)')
  .option('--proximity-square <size>', 'Size of proximity square in meters')
  .option('--query <text>', 'Search query text')
  .option('--page <number>', 'Page number', '1')
  .option('--per-page <number>', 'Results per page', '10')
  .option('--incident-type <type>', 'Filter by type: crash, hazard, theft, unconfirmed, infrastructure_issue')
  .option('--json', 'Output as JSON')
  .action(async (options) => {
    const spinner = ora('Searching incidents...').start();
    try {
      const params = {
        page: options.page,
        per_page: options.perPage
      };

      if (options.proximity) {
        const [lat, lng] = options.proximity.split(',');
        params.proximity = options.proximity;
        if (options.proximitySquare) {
          params.proximity_square = options.proximitySquare;
        }
      }

      if (options.query) {
        params.query = options.query;
      }

      if (options.incidentType) {
        params.incident_type = options.incidentType;
      }

      const data = await searchIncidents(params);
      spinner.stop();

      if (options.json) {
        console.log(JSON.stringify(data, null, 2));
        return;
      }

      if (data.incidents && data.incidents.length > 0) {
        printSuccess(`Found ${data.incidents.length} incidents`);
        printTable(data.incidents, [
          { key: 'id', label: 'ID' },
          { key: 'type', label: 'Type' },
          { key: 'title', label: 'Title', format: (val) => (val || '').substring(0, 40) },
          { key: 'occurred_at', label: 'Date', format: (val) => val ? new Date(val * 1000).toLocaleDateString() : '' }
        ]);
      } else {
        console.log(chalk.yellow('No incidents found.'));
      }
    } catch (error) {
      spinner.stop();
      printError(error.message);
      process.exit(1);
    }
  });

// Get incident details
program
  .command('incident <id>')
  .description('Get details for a specific incident')
  .option('--json', 'Output as JSON')
  .action(async (id, options) => {
    const spinner = ora('Fetching incident...').start();
    try {
      const data = await getIncident(id);
      spinner.stop();

      if (options.json) {
        console.log(JSON.stringify(data, null, 2));
        return;
      }

      const incident = data.incident;
      console.log(chalk.bold.cyan('\nIncident Details:'));
      console.log(chalk.dim('─'.repeat(60)));
      console.log(`${chalk.bold('ID:')} ${incident.id}`);
      console.log(`${chalk.bold('Type:')} ${incident.type}`);
      console.log(`${chalk.bold('Title:')} ${incident.title || 'N/A'}`);
      console.log(`${chalk.bold('Description:')} ${incident.description || 'N/A'}`);
      console.log(`${chalk.bold('Occurred:')} ${incident.occurred_at ? new Date(incident.occurred_at * 1000).toLocaleString() : 'N/A'}`);
      console.log(`${chalk.bold('Location:')} ${incident.address || 'N/A'}`);
      if (incident.media && incident.media.image_url) {
        console.log(`${chalk.bold('Image:')} ${incident.media.image_url}`);
      }
    } catch (error) {
      spinner.stop();
      printError(error.message);
      process.exit(1);
    }
  });

// Search locations
program
  .command('locations')
  .description('Search bicycle locations/markers')
  .option('--proximity <lat,lng>', 'Search near coordinates (lat,lng)')
  .option('--proximity-square <size>', 'Size of proximity square in meters')
  .option('--page <number>', 'Page number', '1')
  .option('--per-page <number>', 'Results per page', '10')
  .option('--json', 'Output as JSON')
  .action(async (options) => {
    const spinner = ora('Searching locations...').start();
    try {
      const params = {
        page: options.page,
        per_page: options.perPage
      };

      if (options.proximity) {
        params.proximity = options.proximity;
        if (options.proximitySquare) {
          params.proximity_square = options.proximitySquare;
        }
      }

      const data = await searchLocations(params);
      spinner.stop();

      if (options.json) {
        console.log(JSON.stringify(data, null, 2));
        return;
      }

      if (data.features && data.features.length > 0) {
        printSuccess(`Found ${data.features.length} locations`);
        const locations = data.features.map(f => ({
          id: f.id,
          type: f.type,
          title: f.properties?.title || 'N/A',
          marker_color: f.properties?.marker_color || 'N/A'
        }));
        printTable(locations, [
          { key: 'id', label: 'ID' },
          { key: 'type', label: 'Type' },
          { key: 'title', label: 'Title' },
          { key: 'marker_color', label: 'Color' }
        ]);
      } else {
        console.log(chalk.yellow('No locations found.'));
      }
    } catch (error) {
      spinner.stop();
      printError(error.message);
      process.exit(1);
    }
  });

program.parse();
