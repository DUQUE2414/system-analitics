import chalk from 'chalk';

export function ejecutarRegistroSistema() {
  console.time('Tiempo de procesamiento');

  console.log(chalk.cyan.bold('\n=== SISTEMA DE REGISTRO Y DEPURACIÓN ==='));

  // Conteo de intentos
  console.count('Intento de conexión');
  console.count('Intento de conexión');
  console.count('Intento de conexión');

  // Advertencias y Errores
  console.warn(chalk.yellow('ADVERTENCIA, Uso elevado de memoria RAM detectado.'));
  console.error(chalk.red('ERROR CRÍTICO, Fallo de sincronización con la base de datos.'));

  // Tabla de accesos
  const registroAccesos = [
    { id: 1, usuario: 'Daniel', estado: 'Exitoso', rol: 'Aprendiz' },
    { id: 2, usuario: 'Sofia', estado: 'Pendiente', rol: 'Instructora' },
    { id: 3, usuario: 'Saul', estado: 'Exitoso', rol: 'Vocero' }
  ];

  console.log(chalk.magenta('\nTabla de accesos al sistema:'));
  console.table(registroAccesos);

  console.timeEnd('Tiempo de procesamiento');
}