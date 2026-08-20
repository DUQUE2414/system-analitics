// Módulo de simulación de trazabilidad y métricas con console
import chalk from 'chalk';

export function ejecutarRegistroSistema() {
  // Inicia la medición de tiempo de ejecución
  console.time('Tiempo de procesamiento');

  console.log(chalk.cyan.bold('\nSISTEMA DE REGISTRO Y DEPURACIÓN'));

  // Contador de ejecuciones repetitivas
  console.count('Intento de conexión');
  console.count('Intento de conexión');
  console.count('Intento de conexión');

  // Logs de advertencia y error visual
  console.warn(chalk.yellow('ADVERTENCIA, Uso elevado de memoria RAM detectado.'));
  console.error(chalk.red('ERROR CRÍTICO, Fallo de sincronización con la base de datos.'));

  // Datos estructurados en formato tabular
  const registroAccesos = [
    { id: 1, usuario: 'Daniel', estado: 'Exitoso', rol: 'Aprendiz' },
    { id: 2, usuario: 'Sofia', estado: 'Pendiente', rol: 'Instructora' },
    { id: 3, usuario: 'Saul', estado: 'Exitoso', rol: 'Vocero' }
  ];

  console.log(chalk.magenta('\nTabla de accesos al sistema:'));
  console.table(registroAccesos);

  // Finaliza y muestra el tiempo transcurrido
  console.timeEnd('Tiempo de procesamiento');
}