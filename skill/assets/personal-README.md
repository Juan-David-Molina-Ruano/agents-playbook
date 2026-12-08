# Reglas personales

Esta carpeta es para que cada persona ajuste el comportamiento de **su** agente. Solo este README
se versiona; todo lo demás que se deje acá está en `.gitignore` y no se sube.

Sin archivos acá, el agente trabaja con las reglas flexibles del repo (`AGENTS.md` y
`docs/estandar/`). Para que se comporte distinto, se dejan uno o más `.md` en esta carpeta; el
agente los lee además de `AGENTS.md`. Los nombres de archivo son libres.

Lo que puede ir acá es lo que depende del setup de cada persona y de la libertad que le da a su
agente: subagentes que usa y qué se les copia en cada encargo (`agentes.md`), acciones que se
reserva (commits, despliegues, migraciones, secretos), idioma y tono, si quiere que se le explique
cada comando, cómo prefiere specs, pruebas o entregas, y qué tan estricta es con las dependencias.

Lo que vale para todo el equipo no va acá: reglas de desarrollo en `docs/estandar/`, reglas del
proyecto en `AGENTS.md`.

Las reglas personales pueden sumar restricciones, pero no aflojar las «Reglas que no se rompen» de
`AGENTS.md`.

Con la skill `playbook` instalada, `/playbook personal` copia acá un perfil de reglas y detecta los
subagentes que tengas.
