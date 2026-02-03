
# AWS Serverless Event Platform – Study & Practice Plan (Feb 1–15, 2026)

## Objetivo General
Construir un **proyecto backend serverless en AWS**, aplicando **DDD + Event-Driven Architecture**, con **TypeScript, Node.js, Jest, IaC**, mensajería (SNS, SQS, Kafka-style), métricas con CloudWatch y simulación de tráfico y fallos, para llegar al trabajo con **criterio senior y conocimiento aplicable**.

---

## Principios Arquitectónicos Clave

- **DDD primero, infraestructura después**
- **Domain Events ≠ Integration Events**
- **Dominio puro, sin AWS**
- **Event-Driven como mecanismo, no como arquitectura aislada**
- **Todo testeable en memoria antes de desplegar**
- **Observabilidad desde el diseño**

---

## Arquitectura General

```
Monorepo
│
├─ packages/
│   ├─ shared/                # Dominio puro
│   │   └─ src/domain/
│   │
│   ├─ order-service/         # Application + Infra
│   │   ├─ src/application/
│   │   ├─ src/infrastructure/
│   │   └─ src/lambdas/
│   │
│   └─ infra/                 # IaC (CDK)
│
└─ docs/
```

---

## Día 1 – Fundaciones del Proyecto
**Objetivo:** Base sólida y profesional

- Crear repo GitHub (monorepo)
- Configurar:
  - TypeScript
  - Jest
  - ESLint / Prettier
  - Commit conventions (`feat`, `chore`, etc.)
- Crear `packages/shared`
- Definir reglas del dominio (Order)

✔ Resultado: repo listo, tooling estable

---

## Día 2 – Dominio con DDD + Domain Events
**Objetivo:** Dominio puro, testeado y expresivo

### Dominio
- `Order` (Entidad)
- `OrderStatus`
- `DomainError`
- `InvalidOrderAmountError`
- `OrderCreatedEvent` (class)

### Reglas Clave
- El dominio **genera eventos**
- El dominio **NO publica eventos**
- Eventos son hechos pasados

### Testing
- Tests unitarios de:
  - Entidad
  - Errores
  - Domain Events

✔ Resultado: dominio desacoplado y listo para event-driven

---

## Día 3 – Application Layer
**Objetivo:** Orquestación, no lógica de negocio

- `CreateOrderUseCase`
- `EventPublisher` (interface)
- Mapper:
  - Domain Event → Integration Event (DTO)
- Tests con mocks

✔ Resultado: dominio + aplicación separados correctamente

---

## Día 4 – Infraestructura de Eventos (AWS)
**Objetivo:** Event-driven real

- SNS (topic)
- SQS (queue)
- DLQ
- Publicación desde Application Layer
- Consumo inicial (logging)

✔ Resultado: eventos fluyen en AWS

---

## Día 5 – Serverless con Lambda + Node.js
**Objetivo:** Ejecución real

- Lambda handler
- API Gateway
- Validaciones
- Error handling

✔ Resultado: API funcional y desacoplada

---

## Día 6 – Testing Avanzado
**Objetivo:** Confianza en el sistema

- Tests de integración
- Contract tests de eventos
- Edge cases

✔ Resultado: seguridad antes de escalar

---

## Día 7 – CloudWatch Metrics & Logs
**Objetivo:** Observabilidad senior

- Custom Metrics
- Logs estructurados
- Alarmas
- Dashboards

✔ Resultado: sistema observable

---

## Día 8 – SQS, Retries y DLQ
**Objetivo:** Resiliencia

- Retry policies
- Backoff
- Manejo de mensajes fallidos

✔ Resultado: sistema tolerante a fallos

---

## Día 9 – Kafka-style Design (Conceptual)
**Objetivo:** Pensar en streams

- Event versioning
- Consumer groups (concepto)
- Idempotencia

✔ Resultado: diseño portable (Kafka / EventBridge)

---

## Día 10 – IaC con AWS CDK
**Objetivo:** Infra reproducible

- Stacks
- Environments
- Outputs

✔ Resultado: cero clicks manuales

---

## Día 11 – Simulación de Tráfico
**Objetivo:** Carga real

- Scripts de carga
- Eventos masivos
- Métricas bajo estrés

✔ Resultado: sistema probado bajo presión

---

## Día 12 – Simulación de Fallos
**Objetivo:** Preparación real

- Timeouts
- Errores forzados
- DLQ activation

✔ Resultado: resiliencia validada

---

## Día 13 – Seguridad y Buenas Prácticas
**Objetivo:** Nivel fintech

- IAM mínimo privilegio
- Secrets
- Variables de entorno

✔ Resultado: producción-ready

---

## Día 14 – Documentación & Clean Up
**Objetivo:** Profesionalismo

- README
- Diagramas
- ADRs

✔ Resultado: repo presentable

---

## Día 15 – Revisión Senior
**Objetivo:** Cierre completo

- Code review crítico
- Checklist senior
- Refactors finales

✔ Resultado: listo para producción y onboarding

---

## Reglas de Oro (recordatorio)

- El dominio no conoce AWS
- Los eventos nacen del dominio
- La infraestructura es reemplazable
- Tests primero
- Observabilidad no es opcional

---

**Estado actual:** Día 2 en progreso  
**Siguiente paso:** Application Layer (Día 3)
