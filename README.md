# InmoBot CRM

**Autor:** John Edison Sarmiento Jaimes

Panel CRM inmobiliario con una aplicación Next.js y reglas deterministas en PHP
para proteger las conversaciones con prospectos.

![Vista previa del dashboard de InmoBot CRM](frontend-next/public/dashboard-preview.png)

*Vista previa estática del panel. Los datos son de demostración y todavía no hay
conexión a Supabase.*

## Tecnologías

- Backend: PHP 8.3 y Composer.
- Frontend: Next.js App Router, TypeScript y Tailwind CSS.
- Datos y autenticación: Supabase/PostgreSQL (pendiente de integrar).
- Pruebas: pytest.
- Integración continua: GitHub Actions.

## Requisitos

- PHP 8.3 o superior
- Composer
- Python 3.13
- Node.js 20.9 o superior y npm
- Git

## Ejecutar las validaciones del backend

Desde la raíz del proyecto, en PowerShell:

```powershell
composer validate --no-check-publish
php -l backend-php\src\GuardrailRules.php
python -m pip install pytest
python -m pytest -v
```

Las pruebas pytest llaman a `GuardrailRules.php`; comprueban identificación de
11 dígitos ASCII, límites de la ventana de 24 horas y prioridad de la pausa
humana frente a las plantillas.

## Ejecutar el dashboard localmente

En PowerShell:

```powershell
Set-Location .\frontend-next
npm ci
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). Para generar una versión
optimizada, ejecuta `npm run build` y luego `npm start`.

## Estructura actual

```text
backend-php/
  src/
    GuardrailRules.php
tests-python/
  test_guardrails_spec.py
frontend-next/
  src/app/
    page.tsx
    layout.tsx
  public/
    dashboard-preview.png
.github/
  workflows/
    ci.yml
composer.json
```

La imagen del README es una captura estática. Para que el dashboard sea
interactivo y accesible por Internet, todavía debe desplegarse en un servicio
como Vercel y conectarse a una fuente de datos.
