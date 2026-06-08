// Los 19 departamentos de Uruguay.
export const DEPARTAMENTOS = [
  "Artigas",
  "Canelones",
  "Cerro Largo",
  "Colonia",
  "Durazno",
  "Flores",
  "Florida",
  "Lavalleja",
  "Maldonado",
  "Montevideo",
  "Paysandú",
  "Río Negro",
  "Rivera",
  "Rocha",
  "Salto",
  "San José",
  "Soriano",
  "Tacuarembó",
  "Treinta y Tres",
] as const;

export type Departamento = (typeof DEPARTAMENTOS)[number];

// Centro aproximado de Uruguay para el estado inicial del mapa.
export const URUGUAY_CENTER: [number, number] = [-32.8, -56.0];
export const URUGUAY_DEFAULT_ZOOM = 7;
