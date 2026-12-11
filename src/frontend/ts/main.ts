declare var M: any;

class Main implements EventListenerObject{

    private listaDevices: Array<Device> = [];
    private idDispositivoEditando: number | null = null;

    constructor() {
        this.buscarDevices();
    }

    handleEvent(object: Event): void {

        let elementoClick = object.currentTarget as HTMLElement;

        if (elementoClick.id.startsWith("cb_")) {
            let inputSwitch = elementoClick as HTMLInputElement;
            let disp: Device = new Device();
            disp.id = parseInt(inputSwitch.id.substring(3));
            disp.state = inputSwitch.checked;
            this.cambiarEstado(disp);

        }else if (elementoClick.id.startsWith("btnEdit_")) {
            const id = parseInt(elementoClick.id.substring(8));
            this.prepararEdicion(id);

        } else if (elementoClick.id.startsWith("btnDel_")) {
            const id = parseInt(elementoClick.id.substring(7));
            this.eliminarDevice(id);

        } else if (elementoClick.id === "btnAbrirAgregar") {
            this.prepararCreacion();

        } else if (elementoClick.id === "btnAgregar") {
            //este elemento solo existe para el button Agregar del modal Agragar o Editar device
            if (this.idDispositivoEditando !== null) {
                this.editarDevice(this.idDispositivoEditando);
            } else {
                this.agregarDevice();
                }
        } else if (elementoClick.id === "btnCancelar") {
            this.resetearModal();

        } else if (elementoClick.id === "btn") {
            this.buscarDevices();
        }
    }

    private prepararCreacion(): void {
        this.idDispositivoEditando = null;
        this.resetearModal();

        const titulo = document.getElementById("modal-titulo");
        const btnGuardar = document.getElementById("btnAgregar");
        if (titulo) titulo.textContent = "Nuevo Dispositivo";
        if (btnGuardar) btnGuardar.textContent = "Agregar";
    }

    private prepararEdicion(id: number): void {
        const device = this.listaDevices.find(d => Number(d.id) === id);
        if (!device) return;

        this.idDispositivoEditando = id;

        const titulo = document.getElementById("modal-titulo");
        const btnGuardar = document.getElementById("btnAgregar");
        const inputName = document.getElementById("input-name") as HTMLInputElement;
        const inputDesc = document.getElementById("input-description") as HTMLInputElement;
        const selectType = document.getElementById("select-type") as HTMLSelectElement;

        if (titulo) titulo.textContent = "Editar Dispositivo";
        if (btnGuardar) btnGuardar.textContent = "Guardar Cambios";


        if (inputName) {
            inputName.placeholder = device.name;
            inputName.value = device.name;
        }
        if (inputDesc) {
            inputDesc.placeholder = device.description;
            inputDesc.value = device.description;
        }
        if (selectType) {
            selectType.value = String(device.type);

            M.FormSelect.init(selectType);
        }


        const modalElem = document.getElementById("modal-agregar");
        if (modalElem) {
            const instance = M.Modal.getInstance(modalElem);
            instance.open();
        }
    }
    private cerrarYLimpiarModal(): void {
        const modalElem = document.getElementById("modal-agregar");
        if (modalElem) {
            M.Modal.getInstance(modalElem).close();
        }
        this.resetearModal();
    }

    private resetearModal(): void {
        const form = document.getElementById("form-nuevo-device") as HTMLFormElement;
        const inputName = document.getElementById("input-name") as HTMLInputElement;
        const inputDesc = document.getElementById("input-description") as HTMLInputElement;
        const selectType = document.getElementById("select-type") as HTMLSelectElement;

        if (form) form.reset();
        if (inputName) inputName.placeholder = "Ej. Luz Sala Principal";
        if (inputDesc) inputDesc.placeholder = "Ej. Lámpara LED de techo";
        if (selectType) {
            selectType.value = "1";
            M.FormSelect.init(selectType);
        }
        this.idDispositivoEditando = null;
    }
    

    private async eliminarDevice(id: number): Promise<void> {
        if (!confirm("¿Estás seguro de que deseas eliminar este dispositivo?")) {
            return;
        }

        try {
            const response = await fetch(`http://localhost:8000/devices/${id}`, {
                method: "DELETE"
            });

            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }

            console.log(`Dispositivo ${id} eliminado correctamente`);
            await this.buscarDevices();

        } catch (error) {
            console.error("Error al eliminar dispositivo:", error);
        }
    }

    private async agregarDevice(): Promise<void> {
        const inputName = document.getElementById("input-name") as HTMLInputElement;
        const inputDesc = document.getElementById("input-description") as HTMLInputElement;
        const selectType = document.getElementById("select-type") as HTMLSelectElement;

        const name = inputName.value.trim();
        const description = inputDesc.value.trim();
        const type = Number(selectType.value);

        if (!name || !description) {
            alert("Por favor completa el nombre y la descripción.");
            return;
        }

        const nuevoDispositivo = {
            name: name,
            description: description,
            state: 0,
            type: type
        };

        try {
            const response = await fetch("http://localhost:8000/devices", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json; charset=UTF-8"
                },
                body: JSON.stringify(nuevoDispositivo)
            });

            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }

            const data = await response.json();
            console.log("Dispositivo agregado (POST):", data);

            this.cerrarYLimpiarModal();
            await this.buscarDevices();

        } catch (error) {
            console.error("Error al agregar dispositivo:", error);
        }
    }

    private async editarDevice(id: number): Promise<void> {
        const inputName = document.getElementById("input-name") as HTMLInputElement;
        const inputDesc = document.getElementById("input-description") as HTMLInputElement;
        const selectType = document.getElementById("select-type") as HTMLSelectElement;

        const name = inputName.value.trim() || inputName.placeholder;
        const description = inputDesc.value.trim() || inputDesc.placeholder;
        const type = Number(selectType.value);

        if (!name || !description) {
            alert("Por favor completa el nombre y la descripción.");
            return;
        }

        const dispositivoActualizado = {
            name: name,
            description: description,
            type: type
        };

        try {
            const response = await fetch(`http://localhost:8000/devices/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json; charset=UTF-8"
                },
                body: JSON.stringify(dispositivoActualizado)
            });

            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }

            const data = await response.json();
            console.log(`Dispositivo ${id} editado (PUT):`, data);

            this.cerrarYLimpiarModal();
            await this.buscarDevices();

        } catch (error) {
            console.error("Error en la petición PUT:", error);
        }
    }


    private async cambiarEstado(disp: Device): Promise<void> {
        const checkbox = document.getElementById(`cb_${disp.id}`) as HTMLInputElement;
        const estadoNumerico = disp.state ? 1 : 0;

        if (checkbox) checkbox.disabled = true;

        try {
            const response = await fetch(`http://localhost:8000/updateStatusDevice/${disp.id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json; charset=UTF-8'
                },
                body: JSON.stringify({ state: estadoNumerico })
            });

            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }

            const data = await response.json();
            console.log('Actualizado (PATCH):', data);
        } catch (error) {
            console.error('Error en la petición PATCH:', error);

            if (checkbox) {
                checkbox.checked = !disp.state;
            }
        } finally {
            if (checkbox) checkbox.disabled = false;
        }
    }

    private async buscarDevices(): Promise<void> {
        try {
            const response = await fetch("http://localhost:8000/devices");
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }

            const devices: Array<Device> = await response.json();
            this.listaDevices = devices;


            const ul: HTMLElement = document.getElementById("dFormulario");
            if (!ul) return;
            
            ul.innerHTML = "";

            for (let s of devices) {

                const estaEncendido: boolean = Number(s.state) === 1 || s.state === true;
                //const icono = s.type == 1 ? "lightbulb.png" : "window.png";
                let icon = "";
                if(s.type == 0){
                    icon = "lightbulb.png"
                } else if(s.type == 1) {
                    icon = "window.png"
                } else if (s.type == 2){
                    icon = "smart_plug.jpg"
                } else if(s.type == 3) {
                    icon = "temperatura.png"
                }


                const checkedAttr = estaEncendido ? "checked" : "";

                const item = `
                    <li class="collection-item avatar">
                        <img src="./static/images/${icon}" alt="" class="circle">
                        <span class="titulo">${s.name}</span>
                        <p>${s.description}</p>
                        <div class="secondary-content" style="display: flex; align-items: center; gap: 14px;">
                            <div class="switch">
                                <label>
                                    Off
                                    <input id="cb_${s.id}" miAttr="${s.id}" type="checkbox" ${checkedAttr}>
                                    <span class="lever"></span>
                                    On
                                </label>
                            </div>
                            <button type="button" id="btnEdit_${s.id}" class="btn-flat waves-effect" title="Editar dispositivo" style="padding: 0 6px;">
                                    <i class="material-icons blue-text text-darken-2">edit</i>
                                </button>
                                <button type="button" id="btnDel_${s.id}" class="btn-flat waves-effect" title="Eliminar dispositivo" style="padding: 0 6px;">
                                    <i class="material-icons red-text">delete</i>
                                </button>
                        </div>
                    </li>`;

                ul.innerHTML += item;
            }

            for (let s of devices) {
                const cbSwitch = document.getElementById(`cb_${s.id}`) as HTMLInputElement;
                if (cbSwitch) {
                    cbSwitch.addEventListener("change", this);
                }
                const btnEdit = document.getElementById(`btnEdit_${s.id}`);
                    if (btnEdit) btnEdit.addEventListener("click", this);

                const btnDel = document.getElementById(`btnDel_${s.id}`);
                    if (btnDel) btnDel.addEventListener("click", this);
            }
        } catch (error) {
            console.error("Algo salió mal al cargar dispositivos:", error);
        }
    }
}

window.addEventListener("load", () => {
    M.Modal.init(document.querySelectorAll('.modal'));
    M.FormSelect.init(document.querySelectorAll('select'));

    const miClase: Main = new Main();

    const idsEstaticos = ["btn", "btnAbrirAgregar", "btnAgregar", "btnCancelar"];
    for (const id of idsEstaticos) {
        const elem = document.getElementById(id);
        if (elem) elem.addEventListener("click", miClase);
    }
});