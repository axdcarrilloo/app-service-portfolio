/* eslint-disable no-console */
/**
 * LoggerService — Servicio centralizado de logging.
 *
 * Encapsula los métodos de consola para:
 * - Evitar el uso directo de console.log/warn/error en componentes y servicios
 * - Permitir deshabilitar logs fácilmente en producción
 * - Facilitar la integración futura con herramientas externas (Sentry, Datadog, etc.)
 *
 * Este es el ÚNICO archivo del proyecto que tiene permiso para usar console.*
 * directamente (eslint-disable aplicado a nivel de archivo).
 */
import { Injectable, isDevMode } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoggerService {

  /** Información general — solo visible en desarrollo */
  log(message: string, ...data: unknown[]): void {
    if (!isDevMode()) return;
    console.log(`[LOG] ${message}`, ...data);
  }

  /** Información de debug — solo visible en desarrollo */
  debug(message: string, ...data: unknown[]): void {
    if (!isDevMode()) return;
    console.log(`[DEBUG] ${message}`, ...data);
  }

  /** Advertencia — visible siempre */
  warn(message: string, ...data: unknown[]): void {
    console.warn(`[WARN] ${message}`, ...data);
  }

  /** Error — visible siempre */
  error(message: string, ...data: unknown[]): void {
    console.error(`[ERROR] ${message}`, ...data);
  }
}
