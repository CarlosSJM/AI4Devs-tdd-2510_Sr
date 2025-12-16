# Prompts Iniciales - Tests Unitarios para Insertar Candidatos

## Contexto
Proyecto: LTI - Sistema de Seguimiento de Talento (Talent Tracking System)
Backend: Express + TypeScript + Prisma
Testing: Jest + ts-jest

---

## Prompt 1: Configurar Jest para el proyecto

**Objetivo:** Preparar el proyecto backend para ejecutar tests unitarios con npm test

```
Tengo que preparar el proyecto backend para ejecutar tests unitarios desde consola usando
el comando npm test. El código está escrito en TypeScript y quiero usar ts-jest.
```

**Resultado:**
- Creación de `jest.config.js` con configuración para ts-jest
- Verificación de dependencias ya existentes (jest, ts-jest, @types/jest)
- Script "test": "jest" ya configurado en package.json

---

## Prompt 2: Crear tests unitarios para insertar candidatos

**Objetivo:** Crear suite de tests cubriendo validación de datos y guardado en BD

```
Necesito crear tests unitarios para la funcionalidad de insertar candidatos en base de datos.
Hay 2 familias principales de tests:
1. Recepción de datos del formulario (validación)
2. Guardado en base de datos

Analiza los archivos:
- src/presentation/controllers/candidateController.ts
- src/application/services/candidateService.ts
- src/application/validator.ts
- src/domain/models/Candidate.ts

Crea tests que cubran ambos procesos usando Jest y mockeando Prisma para no alterar datos reales.
```

**Resultado:**
Suite de tests en `tests-iniciales.test.ts` con:

### Familia 1: Tests de Validación (validateCandidateData)
- Validación de nombre (firstName, lastName)
  - Nombres válidos con letras y espacios
  - Nombres con caracteres españoles (ñ, acentos)
  - Rechazo de nombres vacíos, cortos, largos
  - Rechazo de nombres con números o caracteres especiales

- Validación de email
  - Emails válidos con subdominios
  - Rechazo de emails vacíos, sin @, sin dominio

- Validación de teléfono
  - Teléfonos móviles (6xx, 7xx) y fijos (9xx)
  - Campo opcional
  - Rechazo de formatos inválidos

- Validación de dirección
  - Direcciones válidas
  - Campo opcional
  - Rechazo de direcciones muy largas

- Validación de educación
  - Educación completa válida
  - Educación sin fecha fin (en curso)
  - Rechazo de datos incompletos o fechas inválidas

- Validación de experiencia laboral
  - Experiencia completa válida
  - Rechazo de datos incompletos

- Validación de CV
  - CV válido con filePath y fileType
  - Campo opcional
  - Rechazo de CV incompleto

- Modo edición
  - Omisión de validaciones cuando se proporciona id

### Familia 2: Tests de Guardado en BD (addCandidate con mocks)
- Guardado exitoso de candidato básico
- Guardado con educaciones
- Guardado con experiencias laborales
- Guardado con CV
- Guardado de candidato completo
- Manejo de error por email duplicado (P2002)
- Propagación de errores de validación
- Propagación de errores de base de datos

---

## Buenas Prácticas Aplicadas

1. **Mocking de Prisma**: Se mockean los modelos (Candidate, Education, WorkExperience, Resume) para evitar interacción real con la BD

2. **Estructura AAA (Arrange-Act-Assert)**: Cada test sigue el patrón de preparación, ejecución y verificación

3. **Tests descriptivos**: Uso de describe() anidados para organizar tests por funcionalidad

4. **Datos de prueba reutilizables**: validCandidateData como base para múltiples tests

5. **Limpieza entre tests**: beforeEach con jest.clearAllMocks()

6. **Cobertura de casos positivos y negativos**: Tests tanto para datos válidos como inválidos

7. **Tests independientes**: Cada test puede ejecutarse de forma aislada

---

## Comandos Útiles

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests con cobertura
npm test -- --coverage

# Ejecutar tests en modo watch
npm test -- --watch

# Ejecutar un archivo específico
npm test -- tests-iniciales.test.ts
```
