// Módulo para monitorear hardware e interactuar con el sistema de archivos
import os from 'os';
import fs from 'fs';
import chalk from 'chalk';

let temporizador = null;

// Obtiene métricas clave del sistema operativo y las formatea
export function obtenerDatosSO() {
  const memTotalGB = (os.totalmem() / 1024 ** 3).toFixed(2);
  const memLibreGB = (os.freemem() / 1024 ** 3).toFixed(2);
  const porcentajeLibre = ((os.freemem() / os.totalmem()) * 100).toFixed(1);

  return {
    Plataforma: os.platform(),
    Arquitectura: os.arch(),
    NúcleosCPU: os.cpus().length,
    MemoriaRamTotal: `${memTotalGB} GB`,
    MemoriaRamDisponible: `${memLibreGB} GB (${porcentajeLibre}% libre)`,
    HorasEncendido: `${(os.uptime() / 3600).toFixed(2)} horas`
  };
}

// Guarda un reporte con las métricas en un archivo de texto utilizando el módulo 'fs'
export function guardarReporteSO(rutaArchivo = './reporte-sistema.txt') {
  const datos = obtenerDatosSO();
  const contenido = `REPORTE DEL SISTEMA
Fecha: ${new Date().toLocaleString()}
Plataforma: ${datos.Plataforma}
Arquitectura: ${datos.Arquitectura}
CPU Cores: ${datos.NúcleosCPU}
Memoria Total: ${datos.MemoriaTotal}
Memoria Disponible: ${datos.MemoriaDisponible}
Horas Encendido: ${datos.HorasEncendido}
`;

  fs.writeFileSync(rutaArchivo, contenido, 'utf-8');
  console.log(chalk.green(`\nReporte guardado exitosamente en: ${rutaArchivo}`));
}

// Inicia un bucle de monitoreo en tiempo real
export function iniciarMonitor() {
  if (temporizador) {
    console.log(chalk.yellow('\nEl monitor ya está ejecutándose.'));
    return;
  }

  console.log(chalk.green('\nIniciando monitoreo del PC continuo cada 3 segundos...'));
  
  temporizador = setInterval(() => {
    console.clear();
    console.log(chalk.blue.bold('MONITOR DEL SISTEMA EN TIEMPO REAL'));
    console.table(obtenerDatosSO());
    console.log(chalk.gray('Escribe "detener" o "salir" para volver o finalizar.'));
  }, 3000);
}

// Detiene la actualización periódica del monitor
export function detenerMonitor() {
  if (temporizador) {
    clearInterval(temporizador);
    temporizador = null;
    console.log(chalk.yellow('\nMonitor del sistema detenido.'));
  }
}