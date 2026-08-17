import chalk from 'chalk';
import { ejecutarRegistroSistema } from './registro-sistema.js';
import { iniciarMonitor, detenerMonitor, obtenerDatosSO } from './system-monitor.js';

export function iniciarCLI() {
  mostrarMenu();

  process.stdin.setEncoding('utf-8');
  process.stdin.on('data', (data) => {
    const comando = data.trim().toLowerCase();

    switch (comando) {
      case 'hola':
        console.log(chalk.green('\nHola Bienvenido a la herramienta System Analytics.'));
        break;

      case 'tiempo':
        console.log(chalk.cyan(`\nFecha y hora del sistema: ${new Date().toLocaleString()}`));
        break;

      case 'registro':
        ejecutarRegistroSistema();
        break;

      case 'sistema':
        console.log(chalk.magenta('\nInformación instantánea del sistema:'));
        console.table(obtenerDatosSO());
        break;

      case 'monitor':
        iniciarMonitor();
        break;

      case 'detener':
        detenerMonitor();
        break;

      case 'menu':
        mostrarMenu();
        break;

      case 'salir':
        detenerMonitor();
        console.log(chalk.red('\nSaliendo de la aplicación... ¡Hasta luego!'));
        process.exit(0);

      default:
        console.log(chalk.gray(`\nComando no reconocido: "${comando}". Escribe "menu" para ver las opciones.`));
        break;
    }
  });
}

function mostrarMenu() {
  console.log(chalk.bold.yellow('\nSYSTEM ANALYTICS - MENÚ PRINCIPAL'));
  console.log('Comandos disponibles:');
  console.log(' - ' + chalk.cyan('hola') + ': Muestra un saludo.');
  console.log(' - ' + chalk.cyan('tiempo') + ': Muestra la hora y fecha actual.');
  console.log(' - ' + chalk.cyan('registro') + ': Ejecuta la simulación de logs y tablas (Práctica 1).');
  console.log(' - ' + chalk.cyan('sistema') + ': Muestra métricas puntuales del SO.');
  console.log(' - ' + chalk.cyan('monitor') + ': Inicia la actualización en vivo del SO (Práctica 3).');
  console.log(' - ' + chalk.cyan('detener') + ': Detiene la actualización en vivo del monitor.');
  console.log(' - ' + chalk.cyan('menu') + ': Muestra este menú.');
  console.log(' - ' + chalk.cyan('salir') + ': Cierra la aplicación.\n');
}