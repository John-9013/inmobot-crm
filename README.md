# InmoBot CRM

**Autor:** John Edison Sarmiento Jaimes

Base inicial y ligera para un CRM inmobiliario con reglas de seguridad para
conversaciones. El primer incremento implementa las reglas deterministas en PHP
y las verifica con pytest ejecutando el PHP real.

## Tecnologías previstas

- Backend: PHP 8.3 y Composer.
- Frontend previsto: Next.js y TypeScript.
- Datos y autenticación previstos: Supabase/PostgreSQL.
- Pruebas: pytest.
- Integración continua: GitHub Actions.

El frontend y la conexión a Supabase se añadirán en una etapa posterior. Este
inicio no instala dependencias de Node ni crea servicios en la nube.

## Requisitos del primer incremento

- PHP 8.3 o superior
- Composer
- Python 3.13
- Git

## Ejecutar localmente en PowerShell

Desde la carpeta raíz del proyecto:

```powershell
composer validate --no-check-publish
php -l backend-php\src\GuardrailRules.php
python -m pip install pytest
python -m pytest -v
```

Las pruebas pytest llaman a `GuardrailRules.php`; comprueban identificación de
11 dígitos ASCII, límites de la ventana de 24 horas y prioridad de la pausa
humana frente a las plantillas.

## Estructura actual

```text
backend-php/
  src/
    GuardrailRules.php
tests-python/
  test_guardrails_spec.py
.github/
  workflows/
    ci.yml
composer.json
```
