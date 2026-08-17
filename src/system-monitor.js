import os from 'os';
import chalk from 'chalk';

let temporizador = null;

export function obtenerDatosSO() {
  const memTotalGB = (os.totalmem() / 1024 ** 3).toFixed(2);
  const memLibreGB = (os.freemem() / 1024 ** 3).toFixed(2);
  const porcentajeLibre = ((os.freemem() / os.totalmem()) * 100).toFixed(1);

  return {
    Plataforma: os.platform(),
    Arquitectura: os.arch(),
    NúcleosCPU: os.cpus().length,
    MemoriaTotal: `${memTotalGB} GB`,
    MemoriaDisponible: `${memLibreGB} GB (${porcentajeLibre}% libre)`,
    HorasEncendido: `${(os.uptime() / 3600).toFixed(2)} horas`
  };
}

export function iniciarMonitor() {
  if (temporizador) {
    console.log(chalk.yellow('\nEl monitor ya está ejecutándose.'));
    return;
  }

  console.log(chalk.green('\nIniciando monitoreo continuo cada 3 segundos...'));
  
  temporizador = setInterval(() => {
    console.clear();
    console.log(chalk.blue.bold('=== MONITOR DEL SISTEMA EN TIEMPO REAL ==='));
    console.table(obtenerDatosSO());
    console.log(chalk.gray('Escribe "detener" o "salir" para volver o finalizar.'));
  }, 3000);
}

export function detenerMonitor() {
  if (temporizador) {
    clearInterval(temporizador);
    temporizador = null;
    console.log(chalk.yellow('\nMonitor del sistema detenido.'));
  }
}