<a href="https://www.gotoiot.com/">
    <img src="doc/gotoiot-logo.png" alt="logo" title="Goto IoT" align="right" width="60" height="60" />
</a>

Web App Full Stack Base
=======================

Este proyecto es una aplicación web fullstack que se ejecuta sobre el ecosistema `Docker`. Está compuesta por un compilador de `TypeScript` que te permite utilizar este superset de JavaScript para poder programar un `cliente web`. También tiene un servicio en `NodeJS` que te permite ejecutar código en backend y al mismo tiempo disponibilizar el código del cliente web para interactar con el servicio. Además tiene una `base de datos` MySQL que puede interactuar con el backend para guardar y consultar datos, y de manera adicional trae un `administrador` de base de datos para poder administrar la base en caso que lo necesites.

La aplicación IoT de base que viene con este proyecto se encarga de crear una tabla llamada `Devices` en la base de datos, y la idea es que vos puedas desarrollar el código de backend y frontend que te permita controlar desde el navegador el estado de los devices de un hogar inteligente - *como pueden ser luces, persiana, persianas, enchufes inteligentes y dispositivos de climatización* - y almacenar los estados de cada uno en la base de datos. 

Realizando estas tareas vas a a tener una aplicación fullstack IoT del mundo real que utiliza tecnologías actuales en la que un backend es capaz de interactuar con una DB para cumplir con las peticiones de control que se le mandan desde el cliente web.

En esta imagen podés ver una posible implementación del cliente web que controla los artefactos del hogar.

![architecture](doc/principal.png)

## Comenzando 🚀

Esta sección es una guía con los pasos escenciales para que puedas poner en marcha la aplicación.

<details><summary><b>Mira los pasos necesarios</b></summary><br>

### Instalar las dependencias

Para correr este proyecto es necesario que instales `Docker` y `Docker Compose`. 

En [este artículo](https://www.gotoiot.com/pages/articles/docker_installation_linux/) publicado en nuestra web están los detalles para instalar Docker y Docker Compose en una máquina Linux. Si querés instalar ambas herramientas en una Raspberry Pi podés seguir [este artículo](https://www.gotoiot.com/pages/articles/rpi_docker_installation) de nuestra web que te muestra todos los pasos necesarios.

En caso que quieras instalar las herramientas en otra plataforma o tengas algún incoveniente, podes leer la documentación oficial de [Docker](https://docs.docker.com/get-docker/) y también la de [Docker Compose](https://docs.docker.com/compose/install/).

Continua con la descarga del código cuando tengas las dependencias instaladas y funcionando.

### Descargar el código

Para descargar el código se debe ejecutar el siguiente comando :

```
git clone https://github.com/EthanGA20/app-fullstack-base-2026-i11.git
```

> En caso que no tengas una cuenta en Github podes clonar directamente este repo.

### Ejecutar la aplicación

Para ejecutar la aplicación tenes que correr el comando `docker-compose up` desde la raíz del proyecto. Este comando va a descargar las imágenes de Docker de node, de typescript, de la base datos y del admin de la DB, y luego ponerlas en funcionamiento. 

Para acceder al cliente web ingresa a a la URL [http://localhost:8000/](http://localhost:8000/) y para acceder al admin de la DB accedé a [localhost:8001/](http://localhost:8001/). 

Si pudiste acceder al cliente web y al administrador significa que la aplicación se encuentra corriendo bien. 

> Si te aparece un error la primera vez que corres la app, deteńe el proceso y volvé a iniciarla. Esto es debido a que el backend espera que la DB esté creada al iniciar, y en la primera ejecución puede no alcanzar a crearse. A partir de la segunda vez el problema queda solucionado.

</details>

Continuá explorando el proyecto una vez que lo tengas funcionando.

## Configuraciones de funcionamiento 🔩

Al crearse la aplicación se ejecutan los contenedores de Docker de cada servicio, se crea la base de datos y sus tablas. A continuación podés encontrar info si querés cambiar la estructura de la DB o bien sus configuraciones de acceso.

<details><summary><b>Lee cómo configurar la aplicación</b></summary><br>

### Configuración de la DB

Como ya comprobaste, para acceder PHPMyAdmin tenés que ingresar en la URL [localhost:8001/](http://localhost:8001/). En el login del administrador, el usuario para acceder a la db es `root` y contraseña es la variable `MYSQL_ROOT_PASSWORD` del archivo `docker-compose.yml`.

Para el caso del servicio de NodeJS que se comunica con la DB fijate que en el archivo `src/backend/mysql-connector.js` están los datos de acceso para ingresar a la base.

Si quisieras cambiar la contraseña, puertos, hostname u otras configuraciones de la DB deberías primero modificar el servicio de la DB en el archivo `docker-compose.yml` y luego actualizar las configuraciones para acceder desde PHPMyAdmin y el servicio de NodeJS.

### Estructura de la DB

Al iniciar el servicio de la base de datos, si esta no está creada toma el archivo que se encuentra en `db/dumps/smart_home.sql` para crear la base de datos automáticamente.

En ese archivo está la configuración de la tabla `Devices` y otras configuraciones más. Si quisieras cambiar algunas configuraciones deberías modificar este archivo y crear nuevamente la base de datos para que se tomen en cuenta los cambios.

Tené en cuenta que la base de datos se crea con permisos de superusuario por lo que no podrías borrar el directorio con tu usuario de sistema, para eso debés hacerlo con permisos de administrador. En ese caso podés ejecutar el comando `sudo rm -r db/data` para borrar el directorio completo.

</details>


## Detalles principales 🔍

En esta sección vas a encontrar las características más relevantes del proyecto.

<details><summary><b>Mira los detalles más importantes de la aplicación</b></summary><br>
<br>

### Arquitectura de la aplicación

Como ya pudiste ver, la aplicación se ejecuta sobre el ecosistema Docker, y en esta imagen podés ver el diagrama de arquitectura.

![architecture](doc/architecture.png)

### El cliente web

El cliente web es una Single Page Application que se comunica con el servicio en NodeJS mediante JSON a través de requests HTTP. Puede consultar el estado de dispositivos en la base de datos (por medio del servicio en NodeJS) y también cambiar el estado de los mismos. Los estilos del código están basados en **Material Design**.

### El servicio web

El servicio en **NodeJS** posee distintos endpoints para comunicarse con el cliente web mediante requests HTTP enviando **JSON** en cada transacción. Procesando estos requests es capaz de comunicarse con la base de datos para consultar y controlar el estado de los dispositivos, y devolverle una respuesta al cliente web también en formato JSON. Así mismo el servicio es capaz de servir el código del cliente web.

### La base de datos

La base de datos se comunica con el servicio de NodeJS y permite almacenar el estado de los dispositivos en la tabla **Devices**. Ejecuta un motor **MySQL versión 5.7** y permite que la comunicación con sus clientes pueda realizarse usando usuario y contraseña en texto plano. En versiones posteriores es necesario brindar claves de acceso, por este motivo la versión 5.7 es bastante utilizada para fases de desarrollo.

### El administrador de la DB

Para esta aplicación se usa **PHPMyAdmin**, que es un administrador de base de datos web muy utilizado y que podés utilizar en caso que quieras realizar operaciones con la base, como crear tablas, modificar columnas, hacer consultas y otras cosas más.

### El compilador de TypeScript

**TypeScript** es un lenguaje de programación libre y de código abierto desarrollado y mantenido por Microsoft. Es un superconjunto de JavaScript, que esencialmente añade tipos estáticos y objetos basados en clases. Para esta aplicación se usa un compilador de TypeScript basado en una imagen de [Harmish](https://hub.docker.com/r/harmish) en Dockerhub, y está configurado para monitorear en tiempo real los cambios que se realizan sobre el directorio **src/frontend/ts** y automáticamente generar código compilado a JavaScript en el directorio  **src/frontend/js**. Los mensajes del compilador aparecen automáticamente en la terminal al ejecutar el comando **docker-compose up**.

### Ejecución de servicios

Los servicios de la aplicación se ejecutan sobre **contenedores de Docker**, así se pueden desplegar de igual manera en diferentes plataformas. Los detalles sobre cómo funcionan los servicios los podés ver directamente en el archivo **docker-compose.yml**.

### Organización del proyecto

En la siguiente ilustración podés ver cómo está organizado el proyecto para que tengas en claro qué cosas hay en cada lugar.

```sh
├── db                          # directorio de la DB
│   ├── data                    # estructura y datos de la DB
│   └── dumps                   # directorio de estructuras de la DB
│       └── smart_home.sql      # estructura con la base de datos "smart_home"
├── doc                         # documentacion general del proyecto
└── src                         # directorio codigo fuente
│   ├── backend                 # directorio para el backend de la aplicacion
|       ├──controllers          # directorio de capa de presentacion
            ├── devices.controller.js # codigo que recibe peticiones de una api
        ├──routes               #directorio de rutas de las peticiones
            ├──devices.route.js # codigo que vincula peticiones respectivas
            ├──index.route.js   # codigo que conecta las URLs segun funcionalidad
        ├──services             # directorio de lógica del negocio
            ├──devices.service.js # codigo para gestionar informacion de los dispositivos
│   │   ├── index.js            # codigo principal del backend
│   │   ├── mysql-connector.js  # codigo de conexion a la base de datos
│   │   ├── package.json        # configuracion de proyecto NodeJS
│   │   └── package-lock.json   # configuracion de proyecto NodeJS
│   └── frontend                # directorio para el frontend de la aplicacion
│       ├── js                  # codigo javascript que se compila automáticamente
│       ├── static              # donde alojan archivos de estilos, imagenes, fuentes, etc.
│       ├── ts                  # donde se encuentra el codigo TypeScript a desarrollar
│       └── index.html          # archivo principal del cliente HTML
├── docker-compose.yml          # archivo donde se aloja la configuracion completa
├── README.md                   # este archivo
├── CHANGELOG.md                # archivo para guardar los cambios del proyecto
├── LICENSE.md                  # licencia del proyecto
```

> No olvides ir poniendo tus cambios en el archivo `CHANGELOG.md` a medida que avanzas en el proyecto.

</details>

## Detalles de implementación 💻

En esta sección podés ver los detalles específicos de funcionamiento del código y que son los siguientes.

<details><summary><b>Mira los detalles de implementación</b></summary><br>

### Listar dispositivos creados

### Frontend
![architecture](doc/principal.png)

Se esta usando FETCH para comunicacion en BackEnd.

### Backend
<details><summary><b>Ver los endpoints disponibles</b></summary><br>

```
URL: http://localhost:8000/devices (GET)
```
#### Status 200 OK
```json
[
    {
        "id": 1,
        "name": "Lampara 1",
        "description": "Luz living",
        "state": 1,
        "type": 0
    },
    {
        "id": 2,
        "name": "Lampara 2",
        "description": "Luz cocina",
        "state": 0,
        "type": 0
    },
    {
        "id": 3,
        "name": "Velador",
        "description": "Velador living",
        "state": 1,
        "type": 0
    },
    {
        "id": 4,
        "name": "Persiana 1",
        "description": "Persiana living",
        "state": 1,
        "type": 1
    }
]
```
#### Satus 500 internal error
```json
{ 
    "mensaje": "No funciono la consulta" }
```


```
URL: http://localhost:8000/devices/:id (GET)

Para obtener un dispositivo especifico
```
#### Status 200 OK
```json
[ //ejemplo donde id = 7
    {
        "id": 7,
        "name": "Enchufe 1",
        "description": "Lorem ipsum",
        "state": 0,
        "type": 2
    }
]
```

### Agregar un dispositivo

### Frontend

![architecture](doc/newDevice.png)

Donde:
    - "Nombre dispositivo" es un input de entrada
    - "Descripcion" es un input de entrada
    - "Tipo de dispositivo" es un seletor despegable con los valores: Iluminacion, Persiana, Enchufe, Climatizacion
    - "Nombre dispositivo" y "Descripcion" son valores obligatorios.

Se esta usando FETCH para comunicacion en BackEnd.

```
method: "POST",
                headers: {
                    "Content-Type": "application/json; charset=UTF-8"
                },
                body: {
                    name: nombre device,
                    description: description device,
                    state: 0,
                    type: type device
                }
```

### Backend


<details><summary><b>Ver los endpoints disponibles</b></summary><br>

```
URL: http://localhost:8000/devices (POST)
```
#### Status 201 Created
1) Dato de entrada para creacion de dispositivos

```json
{
	"name": "Enchufe 2",
    "description": "Enchufe prueba 2",
    "state": 0,
    "type": 2
}
``` 

2) Datos de salida
```json
{
    "message": "Dispositivo creado",
    "id": 8 //Numero generado por autoincremento en la base de datos.
}
```

#### Status 500 Error inerno
1) Datos de salida (sin json de entrada)
```json
{
    "error": "Error al guardar el dispositivo"
}
```

</details>

</details>




### Editar dispositivo

![architecture](doc/editDevice.png)

### Frontend

![architecture](doc/editDevice.png)

1) Datos de entrada

```
fetch(`http://localhost:8000/devices/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json; charset=UTF-8"
                },
                body: {
                    name: name,
                    description: description,
                    type: type
                }
})
```


### Backend

<details><summary><b>Endpoints disponibles</b></summary><br>

Endpoint:
```
http://localhost:8000/devices/:id (PUT)

```

#### Status 200 OK

1) Dato de entrada
```json
{ // json de ejemplo 
	"name": "Lampara 3",
    "description": "Lampara prueba nuevo endpoint",
    "type": 2
}
``` 
2) Dato de salida
```json
{
    "mensaje": "Registro actualizado correctamente",
    "affectedRows": 1
}
```
#### Status 404 Not found
1) Dato de salida con id inexistente
```json
{
    "error": "No se encontró el dispositivo"
}
``` 
</details>

</details>

### Eliminar un dispositivo

### Frontend
![architecture](doc/deleteDevice.png)


### Backend

<details><summary><b>Ver los endpoints disponibles</b></summary><br> 

Endpoint:
```
http://localhost:8000/devices/:id (DELETE)
```
Resultado esperado con ID existente:
```
204 No Content
```

Resultado esperado con ID inexistente:
```
404 Not Found
```

```json
{
    "error": "No hay ID"
}
```
</details>

</details>

### Actulizar status de un dispositivo

### Frontend

1) Datos de entrada
```
fetch(`http://localhost:8000/updateStatusDevice/${disp.id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json; charset=UTF-8'
                },
                body: JSON.stringify({ state: estadoNumerico })
})
```

### Backend

<details><summary><b>Ver los endpoints disponibles</b></summary><br> 

Endpoint:
```
http://localhost:8000/updateStatusDevice/:id (PATCH)
```

1) Dato de entrada con id existente
```json
{
    "state": "1"
}
```
2) Resultado esperado
```
200 OK
```
```json
{
    "mensaje": "Estado actualizado correctamente",
    "affectedRow": 1
}
```
3) Resultado esperado con ID inexistente:
```
404 Not Found
```

```json
{
    "error": "No se encontró el dispositivo"
}
```
</details>

</details>


## Tecnologías utilizadas 🛠️

En esta sección podés ver las tecnologías más importantes utilizadas.

<details><summary><b>Mira la lista completa de tecnologías</b></summary><br>

* [Docker](https://www.docker.com/) - Ecosistema que permite la ejecución de contenedores de software.
* [Docker Compose](https://docs.docker.com/compose/) - Herramienta que permite administrar múltiples contenedores de Docker.
* [Node JS](https://nodejs.org/es/) - Motor de ejecución de código JavaScript en backend.
* [MySQL](https://www.mysql.com/) - Base de datos para consultar y almacenar datos.
* [PHPMyAdmin](https://www.phpmyadmin.net/) - Administrador web de base de datos.
* [Material Design](https://material.io/design) - Bibliotecas de estilo responsive para aplicaciones web.
* [TypeScript](https://www.typescriptlang.org/) - Superset de JavaScript tipado y con clases.

</details>

## Licencia 📄

Este proyecto está bajo Licencia ([MIT](https://choosealicense.com/licenses/mit/)). Podés ver el archivo [LICENSE.md](LICENSE.md) para más detalles sobre el uso de este material.

---

**Copyright © Goto IoT 2021** ⌨️ [**Website**](https://www.gotoiot.com) ⌨️ [**Group**](https://groups.google.com/g/gotoiot) ⌨️ [**Github**](https://www.github.com/gotoiot) ⌨️ [**Twitter**](https://www.twitter.com/gotoiot) ⌨️ [**Wiki**](https://github.com/gotoiot/doc/wiki)
