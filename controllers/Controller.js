// controllers/Controller.js

class AdmisionController {
    constructor(modelo, vista) {
        this.model = modelo;
        this.view = vista;
        console.log('🔧 Controller inicializado');
        this.inicializar();
    }

    inicializar() {
        console.log('🔧 Inicializando controlador...');
        this.view.inicializarCalendario();
        this.view.ocultarElementosIniciales();
        this.vincularEventos();
        this.actualizarCurp();
        this.actualizarTitulacion();
        this.inicializarLada();
        this.inicializarAnioIngreso();
        this.inicializarValidacionEmail();
        this.inicializarValidacionesEspeciales();  

        if (this.view.selectParentesco) {
            this.view.selectParentesco.dispatchEvent(new Event('change'));
        }

        if (this.view.selectTipoCalle) {
            this.view.selectTipoCalle.dispatchEvent(new Event('change'));
        }
        
        console.log('✅ Controller inicializado correctamente');
    }
    
    vincularEventos() {
        console.log('🔗 Vinculando eventos...');
        
        document.querySelectorAll('input[name="nacionalidad"]').forEach(radio => {
            radio.addEventListener('change', () => this.actualizarCurp());
        });

        document.querySelectorAll('input[name="titulacion"]').forEach(radio => {
            radio.addEventListener('change', () => this.actualizarTitulacion());
        });

        document.addEventListener('input', evento => {
            if (evento.target.classList.contains('solo-numeros')) {
                this.view.limpiarCampoNumerico(evento.target);
            }
            if (evento.target.classList.contains('numero-domicilio')) {
                evento.target.value = evento.target.value
                    .toUpperCase()
                    .replace(/[^A-Z0-9\-\/ ]/g, '');
            }
        });

        const btnEnviarModal = document.getElementById('btnEnviarModal');
        if (btnEnviarModal) {
            console.log('✅ Botón "Enviar solicitud" vinculado desde Controller');
            btnEnviarModal.addEventListener('click', (evento) => {
                evento.preventDefault();
                console.log('🖱️ Click en "Enviar solicitud" desde Controller');
                this.validarYMostrarResumen();
            });
        } else {
            console.warn('⚠️ Botón "btnEnviarModal" no encontrado en Controller');
        }

        const btnConfirmar = document.getElementById('confirmarEnvio');
        if (btnConfirmar) {
            console.log('✅ Botón "Confirmar envío" vinculado desde Controller');
            btnConfirmar.addEventListener('click', () => {
                console.log('🖱️ Click en "Confirmar envío" desde Controller');
                this.view.ocultarResumen();
                this.enviarDatos();
            });
        }
         else {
            console.warn('⚠️ Botón "confirmarEnvio" no encontrado en Controller');
        }

        document.addEventListener('validarEnvio', () => {
            console.log('📡 Evento "validarEnvio" recibido');
            this.validarYMostrarResumen();
        });

        document.addEventListener('confirmarEnvio', (e) => {
            console.log('📡 Evento "confirmarEnvio" recibido');
            this.view.ocultarResumen();
            this.enviarDatos();
        });
        
        console.log('✅ Eventos vinculados correctamente');
    }

    inicializarLada() {
        ['lada', 'ladaEmergencia'].forEach(id => {
            const input = document.getElementById(id);
            if (!input) return;
            input.value = '+';
            input.addEventListener('focus', () => {
                if (input.value === '') {
                    input.value = '+';
                }
            });
            input.addEventListener('input', () => {
                let numeros = input.value.replace(/\D/g, '');
                numeros = numeros.substring(0, 4);
                input.value = '+' + numeros;
            });
            input.addEventListener('keydown', (e) => {
                if (
                    (e.key === 'Backspace' || e.key === 'Delete') &&
                    input.selectionStart <= 1
                ) {
                    e.preventDefault();
                }
                if (e.key === 'Home') {
                    e.preventDefault();
                    input.setSelectionRange(1, 1);
                }
            });
            input.addEventListener('click', () => {
                if (input.selectionStart === 0) {
                    input.setSelectionRange(1, 1);
                }
            });
            input.addEventListener('paste', (e) => {
                e.preventDefault();
                const texto = (e.clipboardData || window.clipboardData)
                    .getData('text')
                    .replace(/\D/g, '')
                    .substring(0, 4);
                input.value = '+' + texto;
            });
        });
    }

   // ==========================================
// INICIALIZAR AÑO DE INGRESO (PERMITIR 2026 O SUPERIOR)
// ==========================================
inicializarAnioIngreso() {
    const input = document.getElementById('anioIngreso');
    if (!input) return;
    
    if (input.value === '') {
        input.value = '2026';
    }
    
    // ✅ SOLO PERMITIR NÚMEROS
    input.addEventListener('input', () => {
        let numeros = input.value.replace(/\D/g, '');
        input.value = numeros.substring(0, 4);
    });
    
    // ✅ VALIDAR QUE SEA 2026 O SUPERIOR
    input.addEventListener('blur', () => {
        const valor = input.value.trim();
        if (valor === '') {
            input.value = '2026';
            return;
        }
        
        const anio = parseInt(valor);
        if (isNaN(anio)) {
            input.value = '2026';
            return;
        }
        
        if (anio < 2026) {
            alert('El año de ingreso debe ser 2026 o superior');
            input.value = '2026';
        }
    });
}
 // ==========================================
// INICIALIZAR VALIDACIONES ESPECIALES
// ==========================================
inicializarValidacionesEspeciales() {
    // Validación de teléfonos - CONECTA LOS CAMPOS CON LA VALIDACIÓN
    ['telFijo', 'telMovil', 'telFijoEmergencia', 'telMovilEmergencia'].forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('blur', () => {
                this.validarTelefono(input);
            });
            input.addEventListener('input', () => {
                this.validarTelefono(input);
            });
        }
    });
    
    // Validación de código postal
    const cpInput = document.getElementById('cp');
    if (cpInput) {
        cpInput.addEventListener('blur', () => {
            this.validarCP(cpInput);
        });
    }
    
    
    console.log('✅ Validaciones especiales inicializadas');
}
    inicializarValidacionEmail() {
        const emailInput = document.getElementById('email');
        if (!emailInput) return;

        emailInput.addEventListener('input', () => {
            this.validarEmailEnTiempoReal();
        });
        emailInput.addEventListener('blur', () => {
            this.validarEmailEnTiempoReal();
        });
        emailInput.addEventListener('paste', () => {
            setTimeout(() => {
                this.validarEmailEnTiempoReal();
            }, 100);
        });

        console.log('✅ Validación de email inicializada');
    }
validarCP(input) {
    if (!input) return;
    
    const valor = input.value.trim();
    if (valor === '') {
        this.view.mostrarErrorCampo(input, 'El código postal es obligatorio');
        input.classList.add('is-invalid');
        return;
    }
    
    const resultado = this.model.validarCP(valor);
    if (resultado.valido) {
        input.classList.remove('is-invalid');
        input.classList.add('is-valid');
        this.view.limpiarErrorCampo(input);
    } else {
        input.classList.add('is-invalid');
        input.classList.remove('is-valid');
        this.view.mostrarErrorCampo(input, resultado.mensaje);
    }
}
// ==========================================
// VALIDACIÓN DE CURP EN TIEMPO REAL (SOLO LONGITUD)
// ==========================================
validarCURPEnTiempoReal() {
    const curpInput = document.getElementById('curp');
    if (!curpInput) return;
    
    if (this.view.nacionalidadExtranjeraContainer.style.display !== 'none') {
        return;
    }

    const curp = curpInput.value.trim().toUpperCase();
    
    if (curp === '') {
        curpInput.classList.remove('is-valid', 'is-invalid');
        this.view.limpiarErrorCampo(curpInput);
        return;
    }

    // Convertir a mayúsculas automáticamente
    if (curpInput.value !== curp) {
        curpInput.value = curp;
    }

    // ✅ SOLO VALIDA LONGITUD - 18 CARACTERES EXACTOS
    if (curp.length !== 18) {
        curpInput.classList.add('is-invalid');
        curpInput.classList.remove('is-valid');
        this.view.mostrarErrorCampo(curpInput, 'La CURP debe tener exactamente 18 caracteres');
        return;
    }

    // ✅ SI TIENE 18 CARACTERES, ES VÁLIDO (SIN IMPORTAR EL FORMATO)
    curpInput.classList.remove('is-invalid');
    curpInput.classList.add('is-valid');
    this.view.limpiarErrorCampo(curpInput);
}
    validarEmailEnTiempoReal() {
        const emailInput = document.getElementById('email');
        if (!emailInput) return;

        const email = emailInput.value.trim();
        const resultado = this.model.validarEmail(email);

        if (email === '') {
            emailInput.classList.remove('is-valid', 'is-invalid');
            emailInput.setCustomValidity('');
            this.view.limpiarErrorCampo(emailInput);
        } else if (resultado.valido) {
            emailInput.classList.remove('is-invalid');
            emailInput.classList.add('is-valid');
            emailInput.setCustomValidity('');
            this.view.limpiarErrorCampo(emailInput);
        } else {
            emailInput.classList.add('is-invalid');
            emailInput.classList.remove('is-valid');
            emailInput.setCustomValidity(resultado.mensaje);
            this.view.mostrarErrorCampo(emailInput, resultado.mensaje);
        }
    }
validarTelefono(input) {
    if (!input) return;
    
    const valor = input.value.trim();
    
    // Si está vacío y no es requerido, no mostrar error
    if (valor === '') {
        if (!input.hasAttribute('required')) {
            input.classList.remove('is-invalid');
            this.view.limpiarErrorCampo(input);
            return;
        }
        this.view.mostrarErrorCampo(input, 'El teléfono es obligatorio');
        input.classList.add('is-invalid');
        return;
    }
    
    // ✅ USAR EL MODEL PARA VALIDAR (10-15 dígitos)
    const resultado = this.model.validarTelefono(valor);
    if (resultado.valido) {
        input.classList.remove('is-invalid');
        input.classList.add('is-valid');
        this.view.limpiarErrorCampo(input);
    } else {
        input.classList.add('is-invalid');
        input.classList.remove('is-valid');
        this.view.mostrarErrorCampo(input, resultado.mensaje);
    }

    }
    validarEmailParaEnvio() {
        const emailInput = document.getElementById('email');
        const email = emailInput ? emailInput.value.trim() : '';
        
        if (!email) {
            this.view.mostrarErrorCampo(emailInput, 'El correo electrónico es obligatorio');
            return false;
        }

        if (!email.includes('@')) {
            this.view.mostrarErrorCampo(emailInput, 'El correo electrónico debe contener "@"');
            return false;
        }

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(email)) {
            this.view.mostrarErrorCampo(emailInput, 'Formato de correo electrónico inválido');
            return false;
        }

        this.view.limpiarErrorCampo(emailInput);
        return true;
    }

    actualizarCurp() {
        const nacionalidad = this.view.form.querySelector('input[name="nacionalidad"]:checked')?.value;
        this.view.actualizarCurp(nacionalidad === 'Otra (Extranjera)');
    }

    actualizarTitulacion() {
        const titulacion = this.view.form.querySelector('input[name="titulacion"]:checked')?.value;
        this.view.actualizarTitulacion(titulacion === 'Otro');
    }

    validarCamposRequeridos() {
        let esValido = true;
        const radiosRevisados = new Set();

        const camposRequeridos = this.view.form.querySelectorAll('[required]');
        console.log('🔍 Validando', camposRequeridos.length, 'campos requeridos');
        
        camposRequeridos.forEach(campo => {
            if (campo.disabled) {
                return;
            }

            if (campo.id === 'curp' && this.view.nacionalidadExtranjeraContainer?.style.display !== 'none') {
                console.log('⏭️ CURP omitido (extranjero)');
                return;
            }

            if (campo.type === 'radio') {
                if (radiosRevisados.has(campo.name)) return;
                radiosRevisados.add(campo.name);

                const seleccionado = this.view.form.querySelector(`input[name="${campo.name}"]:checked`);
                if (!seleccionado) {
                    esValido = false;
                    this.view.mostrarErrorGrupoRadio(campo, 'Este campo es obligatorio');
                }
                return;
            }

            if (!this.validarCampoObligatorio(campo)) {
                esValido = false;
            }
        });

        return esValido;
    }

    validarCampoObligatorio(campo) {
        if (campo.disabled) return true;

        const valor = campo.value ? campo.value.trim() : '';
        if (valor === '' || valor === 'SELECCIONA') {
            this.view.mostrarErrorCampo(campo, 'Este campo es obligatorio');
            return false;
        }

        this.view.limpiarErrorCampo(campo);
        return true;
    }

    validarSelectPosgrado() {
        const posgrado = this.view.form.querySelector('input[name="posgrado"]:checked')?.value;

        if (posgrado === 'Maestría' && this.view.selectMaestria) {
            const valor = this.view.selectMaestria.value;
            if (!valor || valor === 'SELECCIONA') {
                this.view.mostrarErrorCampo(this.view.selectMaestria, 'Selecciona una maestría');
                return false;
            }
        }

        if (posgrado === 'Doctorado' && this.view.selectDoctorado) {
            const valor = this.view.selectDoctorado.value;
            if (!valor || valor === 'SELECCIONA') {
                this.view.mostrarErrorCampo(this.view.selectDoctorado, 'Selecciona un doctorado');
                return false;
            }
        }

        if (posgrado === 'Especialidad' && this.view.selectEspecialidad) {
            const valor = this.view.selectEspecialidad.value;
            if (!valor || valor === 'SELECCIONA') {
                this.view.mostrarErrorCampo(this.view.selectEspecialidad, 'Selecciona una especialidad');
                return false;
            }
        }

        return true;
    }

    validarPeriodo() {
        const periodoSeleccionado = document.querySelector('input[name="periodo"]:checked');
        const tieneOpciones = this.view.opcionesPeriodo?.querySelectorAll('input[name="periodo"]').length > 0;
        
        if (!periodoSeleccionado && tieneOpciones) {
            this.view.mostrarErrorPeriodo('Selecciona un periodo de ingreso');
            return false;
        }

        this.view.limpiarErrorPeriodo();
        return true;
    }

    validarParentesco() {
        return this.view.validarParentesco();
    }

    validarTipoCalle() {
        return this.view.validarTipoCalle();
    }

    validarPais() {
        return this.view.validarPais();
    }

    validarNacionalidadExtranjera() {
        return this.view.validarNacionalidadExtranjera();
    }

    validarYMostrarResumen() {
        console.log('📋 Iniciando validación...');
        this.view.limpiarValidaciones();

       const emailValido = this.view.validarEmailParaEnvio();
        const requeridosValidos = this.validarCamposRequeridos();
        const posgradoValido = this.validarSelectPosgrado();
        const periodoValido = this.validarPeriodo();
        const parentescoValido = this.validarParentesco();
        const tipoCalleValido = this.validarTipoCalle();
        const paisValido = this.validarPais();
        const nacionalidadExtranjeraValida = this.validarNacionalidadExtranjera();

        const esValido = emailValido &&
                         requeridosValidos && 
                         posgradoValido && 
                         periodoValido && 
                         parentescoValido && 
                         tipoCalleValido && 
                         paisValido &&
                         nacionalidadExtranjeraValida;

        console.log('📊 Validación completa:', esValido ? '✅ Válida' : '❌ Inválida');

        if (!esValido) {
            this.view.mostrarBanner('error');
            this.view.desplazarPrimerError();
            
            if (!emailValido) {
                const emailInput = document.getElementById('email');
                if (emailInput) {
                    emailInput.focus();
                }
            }
            return;
        }

        try {
            const datos = this.model.mapearDatosFormulario(this.view.form);
            const html = this.view.construirResumen(datos);
            this.view.mostrarResumen(html);
        } catch (error) {
            console.error('❌ Error al mapear datos:', error);
            this.view.mostrarBanner('error');
            alert(error.message);
        }
    }

   async enviarDatos(btn = null) {
    try {
        console.log('========================================');
        console.log('🔍 INICIANDO ENVÍO DE DATOS');
        console.log('========================================');
        
        // Si no se pasó el botón, buscarlo
        if (!btn) {
            btn = document.getElementById('confirmarEnvio');
        }
        
        // Verificar el select de nacionalidad extranjera
        const selectExtranjera = document.getElementById('nacionalidadExtranjera');
        if (selectExtranjera) {
            console.log('📌 SELECT EXTRANJERA:');
            console.log('  - value:', selectExtranjera.value);
            console.log('  - selectedIndex:', selectExtranjera.selectedIndex);
            console.log('  - text:', selectExtranjera.options[selectExtranjera.selectedIndex]?.text);
            console.log('  - está visible:', selectExtranjera.style.display !== 'none');
        }
        
        // Verificar el radio de nacionalidad
        const radioNacionalidad = document.querySelector('input[name="nacionalidad"]:checked');
        console.log('📌 RADIO NACIONALIDAD:');
        console.log('  - value:', radioNacionalidad?.value);

        if (!this.view.validarEmailParaEnvio()) {
            const emailInput = document.getElementById('email');
            if (emailInput) {
                emailInput.focus();
                emailInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            this.view.mostrarBanner('error');
            // Reactivar el botón
            if (btn) {
                btn.disabled = false;
                btn.textContent = 'Confirmar envío';
            }
            return;
        }

        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.classList.add('active');
        }

        const datos = this.model.mapearDatosFormulario(this.view.form);
        
        console.log('📤 DATOS COMPLETOS A ENVIAR:');
        console.log(JSON.stringify(datos, null, 2));
        console.log('📌 NACIONALIDAD EXTRANJERA ID:', datos.nacionalidadExtranjeraId);
        console.log('📌 NACIONALIDAD EXTRANJERA NOMBRE:', datos.nacionalidadExtranjera);
        console.log('========================================');

        const response = await fetch('guardar_aspirante.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(datos)
        });

        if (!response.ok) {
            const text = await response.text();
            console.error('❌ Error del servidor:', text.substring(0, 200));
            throw new Error('Error del servidor (status: ' + response.status + ')');
        }

        const resultado = await response.json();
        console.log('📦 Respuesta:', resultado);

        if (loadingOverlay) {
            loadingOverlay.classList.remove('active');
        }

        // Reactivar el botón SIEMPRE al final
        if (btn) {
            btn.disabled = false;
            btn.textContent = 'Confirmar envío';
        }

        if (resultado.success) {
            this.view.mostrarBanner('exito');
            alert(`✅ ¡Solicitud enviada con éxito!\nID de registro: ${resultado.idAspirante || 'N/A'}`);
            this.view.form.reset();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            this.view.mostrarBanner('error');
            alert('❌ Error: ' + (resultado.error || 'Error desconocido'));
        }
        
    } catch (error) {
        console.error('❌ Error al enviar:', error);
        
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.classList.remove('active');
        }
        
        // Reactivar el botón en caso de error
        if (btn) {
            btn.disabled = false;
            btn.textContent = 'Confirmar envío';
        }
        
        this.view.mostrarBanner('error');
        alert('❌ Error: ' + error.message);
    }
}
}

// ==========================================
// INICIALIZACIÓN
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Inicializando aplicación...');
    
    if (typeof AdmisionModel === 'undefined') {
        console.error('❌ AdmisionModel no está definida');
        return;
    }
    if (typeof AdmisionView === 'undefined') {
        console.error('❌ AdmisionView no está definida');
        return;
    }
    
    try {
        const model = new AdmisionModel();
        const view = new AdmisionView();
        const controller = new AdmisionController(model, view);
        
        window.controller = controller;
        window.view = view;
        
        console.log('✅ Aplicación inicializada correctamente');
        console.log('📌 MÉXICO = ID 120, MEXICANA = ID 120');
    } catch (error) {
        console.error('❌ Error al inicializar:', error);
    }
});