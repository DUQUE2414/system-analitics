import chalk from 'chalk';
import { ejecutarRegistroSistema } from './registro-sistema.js';
import { iniciarMonitor, detenerMonitor, obtenerDatosSO } from './system-monitor.js';

export function iniciarPrograma() {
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
        console.log(chalk.red('\nSaliendo de la aplicación...'));
        process.exit(0);

      default:
        console.log(chalk.gray(`\nComando no reconocido: "${comando}". Escribe "menu" para ver las opciones`));
        break;
    }
  });
}

function mostrarMenu() {
  console.log(chalk.bold.yellow('\nSYSTEM ANALYTICS - MENÚ PRINCIPAL'));
  console.log('Comandos disponibles:');
  console.log(chalk.cyan('Hola') + ': Muestra un saludo.');
  console.log(chalk.cyan('Tiempo') + ': Muestra la hora y fecha actual.');
  console.log(chalk.cyan('Registro') + ': Ejecuta la simulación de logs y tablas (Práctica 1)');
  console.log(chalk.cyan('Sistema') + ': Muestra métricas puntuales del SO.');
  console.log(chalk.cyan('Monitor') + ': Inicia la actualización en vivo del SO (Práctica 3)');
  console.log(chalk.cyan('Detener') + ': Detiene la actualización en vivo del monitor');
  console.log(chalk.cyan('Menu') + ': Muestra este menú.');
  console.log(chalk.cyan('Salir') + ': Cierra la aplicación.\n');
}