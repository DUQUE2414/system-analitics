// Módulo para gestionar la CLI y la interacción con el usuario vía terminal
import chalk from 'chalk';
import { ejecutarRegistroSistema } from './registro-sistema.js';
import { iniciarMonitor, detenerMonitor, obtenerDatosSO, guardarReporteSO } from './system-monitor.js';

export function iniciarPrograma() {
  // Despliega el menú de comandos al arrancar
  mostrarMenu();

  // Configura la entrada estándar de la consola en UTF-8
  process.stdin.setEncoding('utf-8');
  process.stdin.on('data', (data) => {
    const comando = data.trim().toLowerCase();

    // Evalúa y procesa el comando ingresado por el usuario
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

      case 'guardar':
        // Genera el reporte del sistema en un archivo de texto plano con 'fs'
        guardarReporteSO();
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

// Imprime en consola la lista con los comandos disponibles
function mostrarMenu() {
  console.log(chalk.yellow('\nSYSTEM ANALYTICS - MENÚ PRINCIPAL'));
  console.log('Comandos disponibles:');
  console.log(chalk.cyan('Hola') + ': Muestra un saludo.');
  console.log(chalk.cyan('Tiempo') + ': Muestra la hora y fecha actual.');
  console.log(chalk.cyan('Registro') + ': Ejecuta la simulación de logs y tablas (Práctica 1)');
  console.log(chalk.cyan('Sistema') + ': Muestra métricas puntuales del SO.');
  console.log(chalk.cyan('Guardar') + ': Genera y guarda un reporte del sistema en un archivo .txt');
  console.log(chalk.cyan('Monitor') + ': Inicia la actualización en vivo del SO (Práctica 3)');
  console.log(chalk.cyan('Detener') + ': Detiene la actualización en vivo del monitor');
  console.log(chalk.cyan('Menu') + ': Muestra este menú.');
  console.log(chalk.cyan('Salir') + ': Cierra la aplicación.\n');
}