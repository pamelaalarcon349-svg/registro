// views/View.js

class AdmisionView {
    constructor() {
        this.form = document.getElementById('formAdmision');
        this.alertaExito = document.getElementById('alertaExito');
        this.alertaError = document.getElementById('alertaError');
        this.linkCurp = document.getElementById('linkCurp');
        this.inputCurp = document.getElementById('curp');
        this.divMaestrias = document.getElementById('maestrias');
        this.divDoctorados = document.getElementById('doctorados');
        this.divEspecialidades = document.getElementById('especialidades');
        this.selectMaestria = document.getElementById('maestriaSelect');
        this.selectDoctorado = document.getElementById('doctoradoSelect');
        this.selectEspecialidad = document.getElementById('especialidadSelect');
        this.opcionesPeriodo = document.getElementById('opcionesPeriodo');
        this.errorPeriodo = document.getElementById('errorPeriodo');
        this.evaluacionContainer = document.getElementById('evaluacionContainer');
        this.evaluacionOpciones = document.getElementById('evaluacionOpciones');
        this.especificarTitulacionContainer = document.getElementById('especificarTitulacionContainer');
        this.especificarTitulacion = document.getElementById('especificarTitulacion');
        this.modalResumen = document.getElementById('modalResumen');
        this.contenidoResumen = document.getElementById('contenidoResumen');
        
        this.selectParentesco = document.getElementById('parentesco');
        this.especificarParentescoContainer = document.getElementById('especificarParentescoContainer');
        this.especificarParentesco = document.getElementById('especificarParentesco');
        
        this.selectTipoCalle = document.getElementById('tipoCalle');
        this.especificarCalleContainer = document.getElementById('especificarCalleContainer');
        this.especificarCalle = document.getElementById('especificarCalle');
        
        this.selectPais = document.getElementById('pais');
        
        this.btnEnviarModal = document.getElementById('btnEnviarModal');
        this.btnConfirmarEnvio = document.getElementById('confirmarEnvio');

        this.nacionalidadExtranjeraContainer = document.getElementById('nacionalidadExtranjeraContainer');
        this.selectNacionalidadExtranjera = document.getElementById('nacionalidadExtranjera');

        this.emailInput = document.getElementById('email');

        this.radiosPosgrado = document.querySelectorAll('input[name="posgrado"]');

        this.inicializarEventos();
    }

    // ==========================================
    // REGLAS DE POSGRADO
    // ==========================================
    obtenerReglasPosgrado(tipoPosgrado, programa) {
        if (tipoPosgrado === 'Especialidad') {
            return {
                periodos: ['Agosto - Diciembre'],
                formasEvaluacion: ['Examen de admisión Junio']
            };
        }

        if (tipoPosgrado === 'Doctorado') {
            if (programa === 'Ciencias en el Área de Ciencias Computacionales') {
                return {
                    periodos: ['Agosto - Diciembre', 'Enero - Mayo'],
                    formasEvaluacion: []
                };
            }
            return {
                periodos: ['Agosto - Diciembre', 'Enero - Mayo'],
                formasEvaluacion: ['Entrevista']
            };
        }

        if (tipoPosgrado === 'Maestría') {
            const reglas = {
                'Enseñanza de Ciencias Exactas': {
                    periodos: ['Agosto - Diciembre', 'Enero - Mayo', 'Mayo - Julio'],
                    formasEvaluacion: ['Examen de Admisión', 'Entrevista']
                },
                'Ciencias y Tecnologías de Seguridad': {
                    periodos: ['Agosto - Diciembre'],
                    formasEvaluacion: [
                        'Examen de Admisión en Mayo',
                        'Examen de Admisión en Julio',
                        'Cursos Propedéuticos de Mayo a Julio'
                    ]
                },
                'Ciencias y Tecnologías Biomédicas': {
                    periodos: ['Agosto - Diciembre'],
                    formasEvaluacion: [
                        'Examen de Admisión en Mayo',
                        'Examen de Admisión en Julio',
                        'Cursos Propedéuticos de Mayo a Julio'
                    ]
                },
                'Ciencias en el Área de Ciencia y Tecnología del Espacio': {
                    periodos: ['Agosto - Diciembre'],
                    formasEvaluacion: [
                        'Examen de Admisión en Mayo',
                        'Examen de Admisión en Julio',
                        'Cursos Propedéuticos de Mayo a Julio'
                    ]
                },
                'Ciencias en el Área de Ciencias Computacionales': {
                    periodos: ['Agosto - Diciembre'],
                    formasEvaluacion: [
                        'Examen de Admisión en Mayo',
                        'Examen de Admisión en Julio',
                        'Cursos Propedéuticos de Mayo a Julio',
                        'Ingreso por Desempeño Académico'
                    ]
                },
                'Ciencias en la Especialidad de Electrónica': {
                    periodos: ['Agosto - Diciembre'],
                    formasEvaluacion: [
                        'Examen de Admisión en Mayo',
                        'Examen de Admisión en Julio',
                        'Cursos Propedéuticos de Mayo a Julio'
                    ]
                },
                'Ciencias en la Especialidad de Óptica': {
                    periodos: ['Agosto - Diciembre'],
                    formasEvaluacion: [
                        'Examen de Admisión en Mayo',
                        'Examen de Admisión en Julio',
                        'Cursos Propedéuticos de Mayo a Julio'
                    ]
                },
                'Ciencias en la Especialidad de Astrofísica': {
                    periodos: ['Agosto - Diciembre'],
                    formasEvaluacion: [
                        'Examen de Admisión en Mayo',
                        'Examen de Admisión en Julio',
                        'Cursos Propedéuticos de Mayo a Julio'
                    ]
                }
            };

            return reglas[programa] || { periodos: [], formasEvaluacion: [] };
        }

        return { periodos: [], formasEvaluacion: [] };
    }
    

    // ==========================================
    // INICIALIZAR EVENTOS
    // ==========================================
    inicializarEventos() {
        
        // Eventos de posgrado
        this.radiosPosgrado.forEach(radio => {
            radio.addEventListener('change', (e) => {
                const tipo = e.target.value;
                this.actualizarPosgrado(tipo);
                this.renderizarPeriodosYEvaluaciones(tipo);
            });
        });

        if (this.selectMaestria) {
            this.selectMaestria.addEventListener('change', () => {
                const tipoPosgrado = this.obtenerTipoPosgradoSeleccionado();
                if (tipoPosgrado === 'Maestría') {
                    this.renderizarPeriodosYEvaluaciones('Maestría');
                }
            });
        }

        if (this.selectDoctorado) {
            this.selectDoctorado.addEventListener('change', () => {
                const tipoPosgrado = this.obtenerTipoPosgradoSeleccionado();
                if (tipoPosgrado === 'Doctorado') {
                    this.renderizarPeriodosYEvaluaciones('Doctorado');
                }
            });
        }

        if (this.selectEspecialidad) {
            this.selectEspecialidad.addEventListener('change', () => {
                const tipoPosgrado = this.obtenerTipoPosgradoSeleccionado();
                if (tipoPosgrado === 'Especialidad') {
                    this.renderizarPeriodosYEvaluaciones('Especialidad');
                }
            });
        }

        // Parentesco
        if (this.selectParentesco) {
            this.selectParentesco.addEventListener('change', () => {
                const valor = this.selectParentesco.value;
                if (valor === 'OTRO') {
                    this.mostrarElemento(this.especificarParentescoContainer, true);
                    if (this.especificarParentesco) {
                        this.especificarParentesco.required = true;
                    }
                } else {
                    this.mostrarElemento(this.especificarParentescoContainer, false);
                    if (this.especificarParentesco) {
                        this.especificarParentesco.required = false;
                        this.especificarParentesco.value = '';
                        this.limpiarErrorCampo(this.especificarParentesco);
                    }
                }
            });
        }

        // Tipo de calle
        if (this.selectTipoCalle) {
            this.selectTipoCalle.addEventListener('change', () => {
                const valor = this.selectTipoCalle.value;
                if (valor === 'OTRO') {
                    this.mostrarElemento(this.especificarCalleContainer, true);
                    if (this.especificarCalle) {
                        this.especificarCalle.required = true;
                    }
                } else {
                    this.mostrarElemento(this.especificarCalleContainer, false);
                    if (this.especificarCalle) {
                        this.especificarCalle.required = false;
                        this.especificarCalle.value = '';
                        this.limpiarErrorCampo(this.especificarCalle);
                    }
                }
            });
        }

        // Nacionalidad
        document.querySelectorAll('input[name="nacionalidad"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                const esExtranjero = e.target.value === 'Otra (Extranjera)';
                this.actualizarCurp(esExtranjero);
            });
        });

        // Titulación
        document.querySelectorAll('input[name="titulacion"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.actualizarTitulacion(e.target.value === 'Otro');
            });
        });

    // Email - Validación en tiempo real
        if (this.emailInput) {
            this.emailInput.addEventListener('input', () => {
                this.validarEmailTiempoReal();
            });
            this.emailInput.addEventListener('blur', () => {
                this.validarEmailTiempoReal();
            });
            this.emailInput.addEventListener('paste', () => {
                setTimeout(() => {
                    this.validarEmailTiempoReal();
                }, 100);
            });
        }
    // CURP - Validación en tiempo real
        if (this.inputCurp) {
            this.inputCurp.addEventListener('input', () => {
                this.validarCURPTiempoReal();
            });}
        // Botones
        if (this.btnEnviarModal) {
            this.btnEnviarModal.addEventListener('click', () => {
                this.manejarEnvio();
            });
        }

//  ELIMINAR ESTE EVENTO - Ya lo maneja Controller
// if (this.btnConfirmarEnvio) {
//     this.btnConfirmarEnvio.addEventListener('click', () => {
//         this.confirmarEnvio();
//     });
// }
        

        // Cargar datos
        this.cargarNacionalidadesExtranjeras();
        this.cargarPaises();
        this.ocultarElementosIniciales();
        this.inicializarCalendario();
        this.actualizarCurp(false);
        this.inicializarValidacionNumeros();
    }

  // views/View.js - SOLO LA PARTE DE NACIONALIDADES

// ==========================================
// CARGAR NACIONALIDADES EXTRANJERAS
// ==========================================
async cargarNacionalidadesExtranjeras() {
    const select = document.getElementById('nacionalidadExtranjera');
    if (!select) {
        console.error('❌ No se encontró el select');
        return;
    }

    console.log('🔍 Cargando nacionalidades...');

    try {
        const response = await fetch('api/nacionalidades.php');
        const resultado = await response.json();

        if (!resultado.success) {
            console.error('❌ Error:', resultado.error);
            select.innerHTML = '<option value="" disabled selected>ERROR AL CARGAR</option>';
            return;
        }

        select.innerHTML = '';

        const defaultOption = document.createElement('option');
        defaultOption.value = '';
        defaultOption.textContent = 'SELECCIONA';
        defaultOption.disabled = true;
        defaultOption.selected = true;
        select.appendChild(defaultOption);

        resultado.data.forEach(item => {
            const option = document.createElement('option');
            option.value = item.id;
            option.textContent = `${item.nombre} (${item.pais})`;
            select.appendChild(option);
        });

        console.log(`✅ Nacionalidades cargadas: ${resultado.data.length}`);

    } catch (error) {
        console.error('❌ Error:', error);
        select.innerHTML = '<option value="" disabled selected>ERROR AL CARGAR</option>';
    }

    this.inicializarSelect2Nacionalidad(select);
}

// ==========================================
// CARGAR PAÍSES
// ==========================================
async cargarPaises() {
    const select = document.getElementById('pais');
    if (!select) {
        console.error('❌ No se encontró el select de países');
        return;
    }

    console.log('🔍 Cargando países...');

    try {
        const response = await fetch('api/paises.php');
        const resultado = await response.json();

        if (!resultado.success) {
            console.error('❌ Error:', resultado.error);
            select.innerHTML = '<option value="" disabled selected>ERROR AL CARGAR</option>';
            return;
        }

        select.innerHTML = '';

        const defaultOption = document.createElement('option');
        defaultOption.value = '';
        defaultOption.textContent = 'SELECCIONA';
        defaultOption.disabled = true;
        defaultOption.selected = true;
        select.appendChild(defaultOption);

        resultado.data.forEach(item => {
            const option = document.createElement('option');
            option.value = item.id;
            option.textContent = `${item.nombre.toUpperCase()} (${item.gentilicio.toUpperCase()})`;
            select.appendChild(option);
        });

        console.log(`✅ Países cargados: ${resultado.data.length}`);

        // Seleccionar México (ID 120)
        for (let i = 0; i < select.options.length; i++) {
            if (parseInt(select.options[i].value) === 120) {
                select.selectedIndex = i;
                console.log('✅ México seleccionado (ID 120)');
                break;
            }
        }

    } catch (error) {
        console.error('❌ Error:', error);
        select.innerHTML = '<option value="" disabled selected>ERROR AL CARGAR</option>';
    }

    this.inicializarSelect2Pais(select);
}
   // views/View.js - Método cargarPaises MODIFICADO

async cargarPaises() {
    const select = document.getElementById('pais');
    if (!select) {
        console.error('❌ No se encontró el select de países');
        return;
    }

    console.log('🔍 Cargando países desde la base de datos...');

    // Mostrar loading
    select.innerHTML = '<option value="" disabled selected>CARGANDO...</option>';

    try {
        const response = await fetch('api/paises.php');
        const resultado = await response.json();

        if (!resultado.success) {
            console.error('❌ Error al cargar países:', resultado.error);
            select.innerHTML = '<option value="" disabled selected>ERROR AL CARGAR</option>';
            return;
        }

        // Limpiar select
        select.innerHTML = '';

        // Opción por defecto
        const defaultOption = document.createElement('option');
        defaultOption.value = '';
        defaultOption.textContent = 'SELECCIONA';
        defaultOption.disabled = true;
        defaultOption.selected = true;
        select.appendChild(defaultOption);

        // ==========================================
        // 🔥 AGREGAR OPCIONES CON EL ID REAL
        // ==========================================
        resultado.data.forEach(item => {
            const option = document.createElement('option');
            // ✅ EL VALUE ES EL ID REAL (NO EL ÍNDICE)
            option.value = item.id;
            const texto = `${item.nombre.toUpperCase()} (${item.gentilicio.toUpperCase()})`;
            option.textContent = texto;
            
            // Debug: ver qué ID se está asignando
            console.log(`  📌 Opción: ID=${item.id}, País=${item.nombre}`);
            
            select.appendChild(option);
        });

        console.log(`✅ Países cargados: ${resultado.data.length} opciones`);

        // ==========================================
        // 🔥 SELECCIONAR MÉXICO POR DEFECTO (ID 120)
        // ==========================================
        let mexicoEncontrado = false;
        for (let i = 0; i < select.options.length; i++) {
            const valor = parseInt(select.options[i].value);
            console.log(`  🔍 Buscando México: opción ${i} = ${valor}`);
            if (valor === 120) {
                select.selectedIndex = i;
                mexicoEncontrado = true;
                console.log(`✅ México seleccionado por defecto (ID 120) - opción ${i}`);
                break;
            }
        }

        if (!mexicoEncontrado) {
            console.warn('⚠️ No se encontró México (ID 120) en la lista de países');
            // Mostrar los IDs disponibles para depuración
            const idsDisponibles = [];
            for (let i = 0; i < select.options.length; i++) {
                idsDisponibles.push(select.options[i].value);
            }
            console.log('IDs disponibles:', idsDisponibles);
        }

    } catch (error) {
        console.error('❌ Error al cargar países:', error);
        select.innerHTML = '<option value="" disabled selected>ERROR AL CARGAR</option>';
    }

    // Inicializar Select2
    this.inicializarSelect2Pais(select);
}
    // ==========================================
    // INICIALIZAR SELECT2
    // ==========================================
    inicializarSelect2Nacionalidad(select) {
        if (typeof $ !== 'undefined' && $.fn.select2) {
            $(select).select2({
                placeholder: 'BUSCA TU NACIONALIDAD',
                allowClear: false,
                width: '100%',
                minimumInputLength: 1
            });
            
            // Evento para cuando se selecciona una opción
            $(select).on('change', function() {
                const selectedValue = $(this).val();
                const selectedText = $(this).find('option:selected').text();
                console.log('🔍 SELECT2 CAMBIÓ: value=' + selectedValue + ', text=' + selectedText);
            });
        }
    }

    inicializarSelect2Pais(select) {
        if (typeof $ !== 'undefined' && $.fn.select2) {
            $(select).select2({
                placeholder: 'BUSCA TU PAÍS',
                allowClear: false,
                width: '100%',
                minimumInputLength: 1
            });
        }
    }

      // ==========================================
    // VALIDACIÓN DE EMAIL EN TIEMPO REAL
    // ==========================================
    validarEmailTiempoReal() {
        if (!this.emailInput) return;
        const email = this.emailInput.value.trim();

        if (email === '') {
            this.emailInput.classList.remove('is-valid', 'is-invalid');
            this.emailInput.setCustomValidity('');
            this.limpiarErrorCampo(this.emailInput);
            return;
        }

        if (!email.includes('@')) {
            this.emailInput.classList.add('is-invalid');
            this.emailInput.classList.remove('is-valid');
            this.emailInput.setCustomValidity('El correo debe contener @');
            this.mostrarErrorCampo(this.emailInput, 'El correo electrónico debe contener "@"');
            return;
        }

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(email)) {
            this.emailInput.classList.add('is-invalid');
            this.emailInput.classList.remove('is-valid');
            this.emailInput.setCustomValidity('Formato de correo inválido');
            this.mostrarErrorCampo(this.emailInput, 'Formato de correo electrónico inválido');
            return;
        }

        this.emailInput.classList.remove('is-invalid');
        this.emailInput.classList.add('is-valid');
        this.emailInput.setCustomValidity('');
        this.limpiarErrorCampo(this.emailInput);
    }

    validarEmailParaEnvio() {
        if (!this.emailInput) return true;
        const email = this.emailInput.value.trim();

        if (!email) {
            this.mostrarErrorCampo(this.emailInput, 'El correo electrónico es obligatorio');
            this.emailInput.classList.add('is-invalid');
            return false;
        }

        if (!email.includes('@')) {
            this.mostrarErrorCampo(this.emailInput, 'El correo electrónico debe contener "@"');
            this.emailInput.classList.add('is-invalid');
            return false;
        }

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(email)) {
            this.mostrarErrorCampo(this.emailInput, 'Formato de correo electrónico inválido');
            this.emailInput.classList.add('is-invalid');
            return false;
        }

        this.limpiarErrorCampo(this.emailInput);
        this.emailInput.classList.remove('is-invalid');
        this.emailInput.classList.add('is-valid');
        return true;
    }

    // ==========================================
    // UTILIDADES
    // ==========================================
    inicializarValidacionNumeros() {
        document.querySelectorAll('.solo-numeros').forEach(campo => {
            campo.addEventListener('input', () => {
                this.limpiarCampoNumerico(campo);
            });
            campo.addEventListener('paste', () => {
                setTimeout(() => this.limpiarCampoNumerico(campo), 10);
            });
        });
    }

    obtenerTipoPosgradoSeleccionado() {
        const radioSeleccionado = document.querySelector('input[name="posgrado"]:checked');
        return radioSeleccionado ? radioSeleccionado.value : null;
    }

    actualizarPosgrado(tipoPosgrado) {
        const esMaestria = tipoPosgrado === 'Maestría';
        const esDoctorado = tipoPosgrado === 'Doctorado';
        const esEspecialidad = tipoPosgrado === 'Especialidad';

        this.mostrarElemento(this.divMaestrias, esMaestria);
        this.mostrarElemento(this.divDoctorados, esDoctorado);
        this.mostrarElemento(this.divEspecialidades, esEspecialidad);

        if (!esMaestria && this.selectMaestria) {
            this.selectMaestria.selectedIndex = 0;
            this.limpiarErrorCampo(this.selectMaestria);
        }

        if (!esDoctorado && this.selectDoctorado) {
            this.selectDoctorado.selectedIndex = 0;
            this.limpiarErrorCampo(this.selectDoctorado);
        }

        if (!esEspecialidad && this.selectEspecialidad) {
            this.selectEspecialidad.selectedIndex = 0;
            this.limpiarErrorCampo(this.selectEspecialidad);
        }
    }

    renderizarPeriodosYEvaluaciones(tipoPosgrado) {
        let programa = '';

        if (tipoPosgrado === 'Maestría' && this.selectMaestria) {
            programa = this.selectMaestria.value;
        } else if (tipoPosgrado === 'Doctorado' && this.selectDoctorado) {
            programa = this.selectDoctorado.value;
        } else if (tipoPosgrado === 'Especialidad' && this.selectEspecialidad) {
            programa = this.selectEspecialidad.value;
        }

        if (!programa || programa === 'SELECCIONA') {
            this.renderizarPeriodos([]);
            this.renderizarFormasEvaluacion([]);
            this.evaluacionContainer.style.display = 'none';
            return;
        }

        const reglas = this.obtenerReglasPosgrado(tipoPosgrado, programa);
        this.renderizarPeriodos(reglas.periodos);
        
        if (reglas.formasEvaluacion && reglas.formasEvaluacion.length > 0) {
            this.evaluacionContainer.style.display = 'block';
            this.renderizarFormasEvaluacion(reglas.formasEvaluacion);
        } else {
            this.evaluacionContainer.style.display = 'none';
        }
    }

    renderizarPeriodos(periodos) {
        if (!this.opcionesPeriodo) return;

        document.querySelectorAll('input[name="periodo"]').forEach(r => r.checked = false);

        if (!periodos || periodos.length === 0) {
            this.opcionesPeriodo.innerHTML = '<p class="periodo-mensaje">No hay periodos disponibles para esta selección.</p>';
            this.limpiarErrorPeriodo();
            return;
        }

        this.opcionesPeriodo.innerHTML = periodos.map(periodo => `
            <div class="radio">
                <label><input type="radio" name="periodo" value="${periodo}"> ${periodo}</label>
            </div>
        `).join('');

        this.limpiarErrorPeriodo();
    }

    renderizarFormasEvaluacion(formasEvaluacion) {
        if (!this.evaluacionOpciones) return;

        document.querySelectorAll('input[name="formaEvaluacion"]').forEach(r => r.checked = false);

        if (!formasEvaluacion || formasEvaluacion.length === 0) {
            this.evaluacionOpciones.innerHTML = '<p class="periodo-mensaje">No hay formas de evaluación disponibles.</p>';
            return;
        }

        this.evaluacionOpciones.innerHTML = formasEvaluacion.map((forma, index) => {
            const checked = (index === 0) ? 'checked' : '';
            return `
                <div class="radio">
                    <label><input type="radio" name="formaEvaluacion" value="${forma}" ${checked}> ${forma}</label>
                </div>
            `;
        }).join('');
    }

    ocultarElementosIniciales() {
        this.mostrarElemento(this.divMaestrias, false, false);
        this.mostrarElemento(this.divDoctorados, false, false);
        this.mostrarElemento(this.divEspecialidades, false, false);
        this.mostrarElemento(this.evaluacionContainer, false, false);
        this.mostrarElemento(this.especificarTitulacionContainer, false, false);
        this.mostrarElemento(this.especificarParentescoContainer, false, false);
        this.mostrarElemento(this.especificarCalleContainer, false, false);
        this.mostrarElemento(this.nacionalidadExtranjeraContainer, false, false);
        
        if (this.opcionesPeriodo) {
            this.opcionesPeriodo.innerHTML = '<p class="periodo-mensaje">Selecciona un posgrado para ver los periodos disponibles.</p>';
        }
        
        if (this.evaluacionOpciones) {
            this.evaluacionOpciones.innerHTML = '<p class="periodo-mensaje">Selecciona una maestría para ver las evaluaciones disponibles.</p>';
        }
    }

    mostrarElemento(elemento, visible, animado = true) {
        if (!elemento) return;

        if (animado && window.jQuery) {
            const $elemento = window.jQuery(elemento);
            visible ? $elemento.slideDown(300) : $elemento.slideUp(300);
            return;
        }

        elemento.style.display = visible ? 'block' : 'none';
    }

    actualizarCurp(esExtranjero) {
        if (!this.inputCurp || !this.linkCurp) return;

        if (esExtranjero) {
            this.inputCurp.disabled = true;
            this.inputCurp.value = '';
            this.limpiarErrorCampo(this.inputCurp);
            this.linkCurp.classList.add('deshabilitado-total');
            
            this.mostrarElemento(this.nacionalidadExtranjeraContainer, true);
            if (this.selectNacionalidadExtranjera) {
                this.selectNacionalidadExtranjera.required = true;
                if (typeof $ !== 'undefined' && $.fn.select2) {
                    $(this.selectNacionalidadExtranjera).val(null).trigger('change');
                }
            }
            return;
        }

        this.inputCurp.disabled = false;
        this.linkCurp.classList.remove('deshabilitado-total');
        
        this.mostrarElemento(this.nacionalidadExtranjeraContainer, false);
        if (this.selectNacionalidadExtranjera) {
            this.selectNacionalidadExtranjera.required = false;
            if (typeof $ !== 'undefined' && $.fn.select2) {
                $(this.selectNacionalidadExtranjera).val(null).trigger('change');
            }
            this.limpiarErrorCampo(this.selectNacionalidadExtranjera);
        }
    }

    actualizarTitulacion(mostrarCampo) {
        this.mostrarElemento(this.especificarTitulacionContainer, mostrarCampo);
        if (!this.especificarTitulacion) return;

        this.especificarTitulacion.required = mostrarCampo;
        if (!mostrarCampo) {
            this.especificarTitulacion.value = '';
            this.limpiarErrorCampo(this.especificarTitulacion);
        }
    }

    inicializarCalendario() {
        const campoFecha = document.getElementById('fecha_nacimiento');
        if (!campoFecha) return;

        if (window.jQuery && window.jQuery.fn.datepicker) {
            window.jQuery('#fecha_nacimiento').datepicker({
                changeYear: true,
                yearRange: '-100:+0',
                dateFormat: 'dd/mm/yy',
                onSelect: function(dateText) {
                    this.value = dateText;
                    this.setCustomValidity('');
                    this.classList.remove('is-invalid');
                    this.classList.remove('error');
                    const error = this.closest('.datepicker-group')?.querySelector('.error-mensaje');
                    if (error) {
                        error.textContent = '';
                    }
                    this.dispatchEvent(new Event('input', { bubbles: true }));
                    this.dispatchEvent(new Event('change', { bubbles: true }));
                }
            });
            return;
        }

        campoFecha.type = 'date';
        campoFecha.removeAttribute('readonly');
        campoFecha.addEventListener('click', () => {
            if (campoFecha.showPicker) campoFecha.showPicker();
        });
    }

    limpiarCampoNumerico(campo) {
        const valorOriginal = campo.value;
        const valorLimpio = valorOriginal.replace(/\D/g, '');

        if (valorOriginal !== valorLimpio) {
            campo.value = valorLimpio;
            this.mostrarAlertaNumeros();
        }
    }

    mostrarAlertaNumeros() {
        document.querySelectorAll('.alerta-numeros').forEach(alerta => alerta.remove());

        const alerta = document.createElement('div');
        alerta.className = 'alerta-numeros';
        alerta.textContent = 'Solo se aceptan números en este campo';
        document.body.appendChild(alerta);

        setTimeout(() => alerta.remove(), 2500);
    }

    limpiarErrorCampo(campo) {
        if (!campo) return;

        campo.classList.remove('input-error');
        
        if (typeof $ !== 'undefined' && $.fn.select2) {
            const container = $(campo).next('.select2-container');
            if (container.length) {
                container.removeClass('select2-container--error');
            }
        }
        
        const contenedor = campo.closest('.form-group') || campo.parentElement;
        const mensaje = contenedor?.querySelector('.error-mensaje');
        if (mensaje) mensaje.textContent = '';
    }

    mostrarErrorCampo(campo, mensaje) {
        if (!campo) return;

        campo.classList.add('input-error');
        
        if (typeof $ !== 'undefined' && $.fn.select2) {
            const container = $(campo).next('.select2-container');
            if (container.length) {
                container.addClass('select2-container--error');
            }
        }
        
        const contenedor = campo.closest('.form-group') || campo.parentElement;
        const mensajeError = contenedor?.querySelector('.error-mensaje');
        if (mensajeError) mensajeError.textContent = mensaje;
    }

    mostrarErrorGrupoRadio(radio, mensaje) {
        const contenedor = radio.closest('.form-group') || radio.parentElement;
        contenedor?.classList.add('input-error');
        const mensajeError = contenedor?.querySelector('.error-mensaje');
        if (mensajeError) mensajeError.textContent = mensaje;
    }

    limpiarErrorGrupoRadio(radio) {
        const contenedor = radio.closest('.form-group') || radio.parentElement;
        contenedor?.classList.remove('input-error');
        const mensajeError = contenedor?.querySelector('.error-mensaje');
        if (mensajeError) mensajeError.textContent = '';
    }

    limpiarErrorPeriodo() {
        if (this.errorPeriodo) this.errorPeriodo.textContent = '';
    }

    mostrarErrorPeriodo(mensaje) {
        if (this.errorPeriodo) this.errorPeriodo.textContent = mensaje;
    }

    validarParentesco() {
        if (!this.selectParentesco) return true;
        
        const valor = this.selectParentesco.value;
        
        if (valor === '' || valor === 'SELECCIONA') {
            this.mostrarErrorCampo(this.selectParentesco, 'Este campo es obligatorio');
            return false;
        }
        
        if (valor === 'OTRO') {
            const especificacion = this.especificarParentesco?.value.trim() || '';
            if (especificacion === '') {
                this.mostrarErrorCampo(this.especificarParentesco, 'Debes especificar el parentesco');
                return false;
            }
            this.limpiarErrorCampo(this.especificarParentesco);
        }
        
        this.limpiarErrorCampo(this.selectParentesco);
        return true;
    }

    validarTipoCalle() {
        if (!this.selectTipoCalle) return true;
        
        const valor = this.selectTipoCalle.value;
        
        if (valor === '' || valor === 'SELECCIONA') {
            this.mostrarErrorCampo(this.selectTipoCalle, 'Selecciona el tipo de calle');
            return false;
        }
        
        if (valor === 'OTRO') {
            const especificacion = this.especificarCalle?.value.trim() || '';
            if (especificacion === '') {
                this.mostrarErrorCampo(this.especificarCalle, 'Debes especificar el tipo de calle');
                return false;
            }
            this.limpiarErrorCampo(this.especificarCalle);
        }
        
        this.limpiarErrorCampo(this.selectTipoCalle);
        return true;
    }

    validarPais() {
        if (!this.selectPais) return true;
        
        const valor = this.selectPais.value;
        
        if (valor === '' || valor === 'SELECCIONA' || !valor) {
            this.mostrarErrorCampo(this.selectPais, 'Selecciona tu país');
            return false;
        }
        
        this.limpiarErrorCampo(this.selectPais);
        return true;
    }

    validarNacionalidadExtranjera() {
        if (this.nacionalidadExtranjeraContainer.style.display === 'none') {
            return true;
        }
        
        const select = document.getElementById('nacionalidadExtranjera');
        if (!select) return true;
        
        const valor = select.value;
        
        if (valor === '' || valor === 'SELECCIONA' || !valor) {
            this.mostrarErrorCampo(select, 'Selecciona tu nacionalidad');
            return false;
        }
        
        this.limpiarErrorCampo(select);
        return true;
    }

    limpiarValidaciones() {
        document.querySelectorAll('.input-error').forEach(campo => campo.classList.remove('input-error'));
        
        document.querySelectorAll('.select2-container--error').forEach(container => {
            container.classList.remove('select2-container--error');
        });
        
        document.querySelectorAll('.error-mensaje').forEach(mensaje => {
            mensaje.textContent = '';
        });
        this.ocultarBanners();
        this.limpiarErrorPeriodo();
        
        if (this.emailInput) {
            this.emailInput.classList.remove('is-valid', 'is-invalid');
        }
    }

    ocultarBanners() {
        if (this.alertaExito) this.alertaExito.style.display = 'none';
        if (this.alertaError) this.alertaError.style.display = 'none';
    }

    mostrarBanner(tipo) {
        this.ocultarBanners();

        if (tipo === 'exito' && this.alertaExito) {
            this.alertaExito.style.display = 'block';
        }

        if (tipo === 'error' && this.alertaError) {
            this.alertaError.style.display = 'block';
        }
    }

    desplazarPrimerError() {
        const primerError = document.querySelector('.input-error');
        if (!primerError) return;

        const top = primerError.getBoundingClientRect().top + window.pageYOffset - 100;
        window.scrollTo({ top, behavior: 'smooth' });
    }

    manejarEnvio() {
        this.limpiarValidaciones();
        
        const emailValido = this.validarEmailParaEnvio();
        if (!emailValido) {
            if (this.emailInput) {
                this.emailInput.focus();
                this.emailInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            this.mostrarBanner('error');
            return;
        }
        
        const evento = new CustomEvent('validarEnvio');
        document.dispatchEvent(evento);
    }

    // ==========================================
    // CONSTRUIR RESUMEN
    // ==========================================
    construirResumen(datos) {
        if (!datos) {
            return '<p>No hay datos para mostrar</p>';
        }

        const formatearLista = (lista, campos, vacio = 'Ninguno') => {
            if (!lista || lista.length === 0) return `<li>${this.texto(vacio)}</li>`;
            return lista.map(item => {
                const partes = campos.map(campo => {
                    const valor = item[campo.key] || 'No especificado';
                    return `<strong>${campo.label}:</strong> ${this.texto(valor)}`;
                });
                return `<li>${partes.join(' | ')}</li>`;
            }).join('');
        };

        const nombreCompleto = `${datos.nombre || ''} ${datos.primerApellido || ''} ${datos.segundoApellido || ''}`.trim() || 'No especificado';
        const domicilio = datos.domicilio || {};
        const direccion = `${domicilio.calle || ''} ${domicilio.numExt || ''}${domicilio.numInt ? ' Int. '+domicilio.numInt : ''}, ${domicilio.colonia || ''}, CP ${domicilio.cp || ''}, ${domicilio.municipio || ''}, ${domicilio.estado || ''}`.trim() || 'No especificada';

        const datosAcademicos = datos.datosAcademicos || {};
        const posgradoDetalle = datosAcademicos.posgradoDetalle || 'No seleccionado';
        const anioIngreso = datosAcademicos.anioIngreso || 'No especificado';
        const periodo = datosAcademicos.periodo || 'No seleccionado';
        const formaEvaluacion = datosAcademicos.formaEvaluacion || '';

        const contacto = datos.contacto || {};
        const email = contacto.email || 'No especificado';

        const contactoEmergencia = datos.contactoEmergencia || {};
        const nombreEmergencia = `${contactoEmergencia.nombre || ''} ${contactoEmergencia.primerApellido || ''} ${contactoEmergencia.segundoApellido || ''}`.trim() || 'No especificado';

        const estudiosPrevios = datos.estudiosPrevios || {};
        const motivacion = datos.motivacion || {};

        const dominioIngles = datos.dominioIngles || {};
        const experiencia = datos.experienciaLaboral || [];
        const publicaciones = datos.publicaciones || [];

        const emailDisplay = email !== 'No especificado' 
            ? `<span style="color: #198754; font-weight: bold;">✓ ${this.texto(email)}</span>`
            : this.texto(email);

        let html = `
            <div class="section-title">DATOS GENERALES DEL ASPIRANTE</div>
            <ul>
                <li><strong>Nacionalidad:</strong> ${this.texto(datos.nacionalidad)}</li>
                <li><strong>CURP:</strong> ${this.texto(datos.curp)}</li>
                <li><strong>Nombre completo:</strong> ${this.texto(nombreCompleto)}</li>
                <li><strong>Sexo:</strong> ${this.texto(datos.sexo)}</li>
                <li><strong>Fecha de nacimiento:</strong> ${this.texto(datos.fechaNacimiento)}</li>
                <li><strong>Lugar de nacimiento:</strong> ${this.texto(datos.lugarNacimiento)}</li>
            </ul>

            <ul>
                <li><strong>Lada internacional:</strong> ${this.texto(contacto.lada)}</li>
                <li><strong>Teléfono fijo:</strong> ${this.texto(contacto.telFijo)}</li>
                <li><strong>Extensión:</strong> ${this.texto(contacto.ext)}</li>
                <li><strong>Teléfono móvil:</strong> ${this.texto(contacto.telMovil)}</li>
                <li><strong>Correo electrónico:</strong> ${emailDisplay}</li>
            </ul>

            <div class="section-title">DOMICILIO</div>
            <ul>
                <li><strong>Código Postal:</strong> ${this.texto(domicilio.cp)}</li>
                <li><strong>Estado:</strong> ${this.texto(domicilio.estado)}</li>
                <li><strong>Municipio o Alcaldía:</strong> ${this.texto(domicilio.municipio)}</li>
                <li><strong>Localidad:</strong> ${this.texto(domicilio.localidad)}</li>
                <li><strong>Colonia:</strong> ${this.texto(domicilio.colonia)}</li>
                <li><strong>Tipo de calle:</strong> ${this.texto(domicilio.tipoCalle)}</li>
                <li><strong>Calle:</strong> ${this.texto(domicilio.calle)}</li>
                <li><strong>Número exterior:</strong> ${this.texto(domicilio.numExt)}</li>
                <li><strong>Número interior:</strong> ${this.texto(domicilio.numInt)}</li>
                <li><strong>País:</strong> ${this.texto(domicilio.pais)}</li>
            </ul>

            <div class="section-title">CONTACTO DE EMERGENCIA</div>
            <ul>
                <li><strong>Nombre:</strong> ${this.texto(nombreEmergencia)}</li>
                <li><strong>Lada internacional:</strong> ${this.texto(contactoEmergencia.lada)}</li>
                <li><strong>Teléfono fijo:</strong> ${this.texto(contactoEmergencia.telFijo)}</li>
                <li><strong>Extensión:</strong> ${this.texto(contactoEmergencia.ext)}</li>
                <li><strong>Teléfono móvil:</strong> ${this.texto(contactoEmergencia.telMovil)}</li>
                <li><strong>Parentesco:</strong> ${this.texto(contactoEmergencia.parentesco)}</li>
            </ul>

            <div class="section-title">DATOS ACADEMICOS DEL ASPIRANTE</div>
            <ul>
                <li><strong>Posgrado:</strong> ${this.texto(posgradoDetalle)}</li>
                <li><strong>Año de ingreso:</strong> ${this.texto(anioIngreso)}</li>
                <li><strong>Periodo:</strong> ${this.texto(periodo)}</li>
        `;

        if (formaEvaluacion) {
            html += `<li><strong>Forma de Evaluación:</strong> ${this.texto(formaEvaluacion)}</li>`;
        }

        html += `
            </ul>

            <div class="section-title">DATOS DE ESTUDIO PREVIOS</div>
            <ul>
                <li><strong>Institución:</strong> ${this.texto(estudiosPrevios.institucion)}</li>
                <li><strong>Grado académico:</strong> ${this.texto(estudiosPrevios.gradoAcademico)}</li>
                <li><strong>Año de obtención:</strong> ${this.texto(estudiosPrevios.anioGrado)}</li>
                <li><strong>Promedio:</strong> ${this.texto(estudiosPrevios.promedio)}</li>
                <li><strong>Tipo de titulación:</strong> ${this.texto(estudiosPrevios.tipoTitulacion)}</li>
            </ul>

            <div class="section-title">DOMINIO DEL IDIOMA INGLES</div>
            <ul>
                <li><strong>Expresión escrita:</strong> ${this.texto(dominioIngles.expresionEscrita)}</li>
                <li><strong>Expresión oral:</strong> ${this.texto(dominioIngles.expresionOral)}</li>
                <li><strong>Comprensión lectora:</strong> ${this.texto(dominioIngles.comprensionLectora)}</li>
                <li><strong>Comprensión auditiva:</strong> ${this.texto(dominioIngles.comprensionAuditiva)}</li>
            </ul>

            <div class="section-title">EXPERIENCIA LABORAL</div>
            <ul>
                ${formatearLista(experiencia, 
                    [
                        {label: 'Institución', key: 'institucion'},
                        {label: 'Tipo', key: 'tipoExperiencia'},
                        {label: 'Puesto', key: 'puesto'},
                        {label: 'Tiempo', key: 'tiempoLaborado'}
                    ], 
                    'No registra experiencia laboral'
                )}
            </ul>

            <div class="section-title">PUBLICACIONES CIENTÍFICAS</div>
            <ul>
                ${formatearLista(publicaciones, 
                    [
                        {label: 'Título', key: 'titulo'},
                        {label: 'Tipo', key: 'tipoPublicacion'},
                        {label: 'DOI/Enlace', key: 'doi'}
                    ], 
                    'No registra publicaciones'
                )}
            </ul>

            <div class="section-title">RAZÓN POR LA CUAL DESEAS ESTUDIAR UN POSGRADO EN EL INAOE</div>
            <ul>
                <li><strong>Razón para estudiar en el INAOE:</strong> ${this.texto(motivacion.razon)}</li>
                <li><strong>Medio por el que se enteró:</strong> ${this.texto(motivacion.medio)}</li>
            </ul>
        `;

        return html;
    }

 texto(valor, respaldo = 'No especificado') {
    const texto = valor || respaldo;
    // Cambiar toUpperCase() por toLocaleUpperCase('es-ES')
    return this.escaparHtml(String(texto).toLocaleUpperCase('es-ES'));
}
    escaparHtml(valor) {
        return String(valor || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    mostrarResumen(html) {
        if (this.contenidoResumen) {
            this.contenidoResumen.innerHTML = html || '<p>No hay datos para mostrar</p>';
        }

        if (window.jQuery && window.jQuery.fn.modal) {
            window.jQuery(this.modalResumen).modal({
                backdrop: 'static',
                keyboard: true
            });
            window.jQuery(this.modalResumen).modal('show');
            return;
        }

        if (this.modalResumen) {
            this.modalResumen.style.display = 'block';
        }
    }

    ocultarResumen() {
        if (window.jQuery && window.jQuery.fn.modal) {
            window.jQuery(this.modalResumen).modal('hide');
            return;
        }

        if (this.modalResumen) {
            this.modalResumen.style.display = 'none';
        }
    }

    async confirmarEnvio() {
        try {
            if (!this.validarEmailParaEnvio()) {
                if (this.emailInput) {
                    this.emailInput.focus();
                }
                this.mostrarBanner('error');
                return;
            }

            this.ocultarResumen();
            
            const btn = this.btnConfirmarEnvio;
            const textoOriginal = btn.textContent;
            btn.textContent = 'Enviando...';
            btn.disabled = true;

            const evento = new CustomEvent('confirmarEnvio', {
                detail: { btn, textoOriginal }
            });
            document.dispatchEvent(evento);
            
        } catch (error) {
            console.error('Error:', error);
            if (this.btnConfirmarEnvio) {
                this.btnConfirmarEnvio.disabled = false;
                this.btnConfirmarEnvio.textContent = 'Confirmar envío';
            }
            alert('Ocurrió un error al enviar la solicitud');
        }
    }
}

if (typeof window !== 'undefined') {
    window.AdmisionView = AdmisionView;
}

console.log('✅ AdmisionView cargado correctamente');
console.log('📌 MÉXICO = ID 120, MEXICANA = ID 120');