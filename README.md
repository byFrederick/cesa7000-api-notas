# API de notas

Aplicación de ejemplo para el trabajo de CESA7000. Es un pequeño servidor HTTP en Node.js, sin dependencias, que hace cálculos sobre notas de 0 a 10.

## Requisitos

Node.js 24.

## Cómo arrancarla

```
npm start
```

El servidor escucha en http://localhost:3000. El puerto se puede cambiar con la variable de entorno `PORT`.

## Rutas

| Ruta | Ejemplo | Respuesta |
| --- | --- | --- |
| `/` | `/` | `{"mensaje":"API de notas CESA7000"}` |
| `/media` | `/media?notas=5,7,9` | `{"media":7,"aprobado":true}` |
| `/calificacion` | `/calificacion?nota=7.5` | `{"nota":7.5,"calificacion":"Notable"}` |

Las notas se escriben con punto para los decimales (6.5) y, en `/media`, separadas por comas.

Si los datos no son válidos (falta la nota, lista vacía, una nota fuera de 0 a 10, texto en lugar de números), responde con el código 400 y un mensaje de error. Una ruta que no existe devuelve 404, y cualquier método que no sea GET, 405.

## Estructura

```
src/notas.js      funciones de cálculo: media, aprobado y calificación
src/server.js     servidor HTTP que publica las funciones
tests/            tests unitarios y de integración (Jest)
```

La escala de calificaciones es la habitual: Suspenso (menos de 5), Aprobado (de 5 a menos de 6), Bien (de 6 a menos de 7), Notable (de 7 a menos de 9) y Sobresaliente (9 o más).

## Tests

`npm test` ejecuta Jest con cobertura (umbral del 80 % de líneas) y genera `reports/junit.xml`. `tests/notas.test.js` prueba los cálculos y `tests/server.test.js` las respuestas HTTP (200, 400, 404 y 405).

## Pipeline CI/CD

Cada cambio entra por una rama y una pull request. `main` está protegida: exige la PR y el check `test` en verde.

| Etapa | Jenkins (`Jenkinsfile`) | GitHub Actions (`.github/workflows/ci.yml`) |
| --- | --- | --- |
| Clonar | `checkout scm` | `actions/checkout` |
| Tests | `npm ci`, `npm test` (Jest, cobertura ≥ 80 %, JUnit) | job `test` |
| Calidad | SonarQube local + Quality Gate | SonarQube Cloud + Quality Gate |
| Build imagen | `freddycr42/api-notas:1.0.N` y `latest` | `freddycr42/api-notas:gha-N` (solo fuera de las PR) |
| Seguridad | Trivy 0.76.2: falla con vulnerabilidades CRITICAL corregibles | Trivy 0.76.2 (acción fijada por SHA) |
| Publicar | DockerHub, si `PUBLICAR` | DockerHub, en push a `main` o si `publicar` |

## Entorno local de Jenkins y SonarQube

```
cd jenkins-local
docker compose up -d --build
```

Jenkins queda en http://localhost:8080 y SonarQube en http://localhost:9000. En Jenkins hacen falta:

- la tool NodeJS `node24`;
- la tool `sonar-scanner`;
- el servidor SonarQube `sonarqube` (`http://sonarqube:9000`);
- las credenciales `dockerhub-cred` y `sonar-token`.

## Enlaces

- Imagen: https://hub.docker.com/r/freddycr42/api-notas
- SonarQube Cloud: https://sonarcloud.io/project/overview?id=byFrederick_cesa7000-api-notas
