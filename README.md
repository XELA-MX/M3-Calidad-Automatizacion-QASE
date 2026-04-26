# E2E Saucedemo + QASE

Caso automatizado: `CALIDAD-3`

## Requisitos

- Node.js 18+
- npm
- Proyecto QASE `CALIDAD`
- API Token de QASE

## Instalacion

```bash
npm install
npx playwright install chromium
```

## Variables de entorno

Crear archivo `.env` en la raiz:

```env
QASE_MODE=testops
QASE_TESTOPS_PROJECT=CALIDAD
QASE_TESTOPS_API_TOKEN=tu_token_real
```

## Ejecutar pruebas

```bash
npx playwright test
```

PowerShell:

```powershell
$env:QASE_MODE='testops'
npx playwright test
```

## Archivos principales

- `tests/purchase.e2e.spec.ts`
- `playwright.config.ts`
- `qase.config.json`
